import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Store } from '@ngrx/store'
import { environment } from 'src/environments/environment'
import { SetSettingAction } from '../../store/settings/actions'
import { NavigationService } from '../utils/navigation.service'
import { getSettings, getState } from 'src/app/core/store/reducers'
import { BehaviorSubject, Observable, combineLatest, lastValueFrom, map } from 'rxjs'
import { LoginResponse, UserPerson } from 'src/app/shared/models/auth'
import { ICompany } from 'src/app/shared/interfaces/auth'
import { LoginType, UserRole } from 'src/app/shared/interfaces/auth'
import { SetStateAction } from '../../store/state/actions'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { Logger } from 'src/app/shared/utils/logger'

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private token: string
  private token_expiration: number
  private userSubs: BehaviorSubject<UserPerson> = new BehaviorSubject(null)
  private currCompany?: ICompany

  constructor(
    private http: HttpClient,
    private store: Store,
    private navigationService: NavigationService
  ) {
    combineLatest([this.store.select(getSettings), this.store.select(getState)]).subscribe(([settings, state]) => {
      this.token = settings.token
      this.token_expiration = settings.token_expiration

      this.currCompany = state.company

      if (this.userSubs.value != state.user) {
        this.userSubs.next(state.user)
      }
    })
  }

  passwordRecovery(email, cnpjf, captcha) {
    return lastValueFrom(this.http.post(`${environment.auth_url}/auth/password-recovery`, { email, cnpjf, captcha }))
  }

  changePassword(data: any, token: string): Promise<any> {
    const headers = { authorization: 'Bearer ' + token }
    return lastValueFrom(this.http.post(`${environment.auth_url}/auth/change-password`, data, { headers }))
  }

  async clarify(token: string) {
    const headers = { authorization: 'Bearer ' + token }
    return lastValueFrom(this.http.get(`${environment.auth_url}/auth/clarify`, { headers }))
  }

  async login(username, password, captcha) {
    const { user, access_token, expires_in, refresh_token } = await lastValueFrom(
      this.http.post<LoginResponse>(`${environment.auth_url}/auth/signin`, {
        username,
        password,
        captcha,
        mode: EnvVars.get<LoginType>('mode'),
      })
    )

    if (!access_token) return false

    this.store.dispatch(
      new SetSettingAction({
        token: access_token,
        token_expiration: Date.now() + expires_in,
        refresh_token,
      })
    )
    this.store.dispatch(new SetStateAction({ user }))

    return true
  }

  async loginWithGoogle(token: string, mode: LoginType) {
    const response = await lastValueFrom(
      this.http.post<LoginResponse & { user_exists: boolean }>(`${environment.auth_url}/auth/signin-google`, {
        token,
        mode,
      })
    )

    if (!response) {
      return false
    }

    const { user } = response

    this.store.dispatch(
      new SetSettingAction({
        token: response.access_token,
        token_expiration: Date.now() + response.expires_in,
        refresh_token: response.refresh_token,
      })
    )
    this.store.dispatch(new SetStateAction({ user }))
    return response
  }

  validateGoogleToken(token: string) {
    return lastValueFrom(
      this.http.get<{ name: string; email: string; user_exists: boolean }>(
        `${environment.auth_url}/auth/validate-google-token`,
        {
          params: {
            token,
          },
        }
      )
    )
  }

  async setGoogleAccount(g_token: string, mode: LoginType) {
    const response = await lastValueFrom(
      this.http.post<LoginResponse & { user_exists: boolean }>(`${environment.auth_url}/auth/set-google-account`, {
        g_token,
        mode,
      })
    )

    if (!response) {
      return false
    }

    const { user } = response

    this.store.dispatch(
      new SetSettingAction({
        token: response.access_token,
        token_expiration: Date.now() + response.expires_in,
        refresh_token: response.refresh_token,
      })
    )
    this.store.dispatch(new SetStateAction({ user }))
    return response
  }

  getAuthHeader() {
    return { authorization: `bearer ${this.token}` || '' }
  }

  logout() {
    this.store.dispatch(new SetSettingAction({ token: null, token_expiration: null, refresh_token: null }))
    this.store.dispatch(new SetStateAction({ user: null, company: null }))
    this.navigationService.navigate([`/auth/login`])
  }

  async isLoggedIn(p?: string): Promise<boolean> {
    if (this.token && !this.userSubs.value) {
      await this.loadUser()
    }

    if (this.userSubs.value) {
      return true
    }

    this.navigationService.navigate(['/auth/login'], { queryParams: { p } })

    return false
  }

  async updateToken(options: { id_company?: string; role?: string } = {}) {
    const { user, access_token, expires_in, refresh_token } = await lastValueFrom(
      this.http.post<LoginResponse>(`${environment.auth_url}/auth/update`, { ...options, mode: environment.mode })
    )
    this.store.dispatch(
      new SetSettingAction({
        token: access_token,
        token_expiration: Date.now() + expires_in,
        refresh_token,
      })
    )
    this.store.dispatch(new SetStateAction({ user }))

    return true
  }

  async loadUser() {
    try {
      const user = await lastValueFrom(this.http.get<UserPerson>(`${environment.auth_url}/auth/me`))
      this.userSubs.next(user)
      this.store.dispatch(new SetStateAction({ user }))
    } catch (err) {
      Logger.warn(err)
    }
  }
  

  hasRole(role: UserRole): Observable<boolean> {
    return this.getUser().pipe(map(user => user?.roles?.includes(role) ?? false))
  }

  hasCompany(): Observable<boolean> {
    return this.getUser().pipe(
      map(user => !!(this.currCompany && user?.companies?.find(company => company.id_company == this.currCompany?.id)))
    )
  }

  getUser(): Observable<UserPerson | undefined> {
    return this.userSubs.asObservable()
  }

  getUserValue(): UserPerson | null {
    return this.userSubs.value
  }

  async checkUsername(username: string) {
    return lastValueFrom(this.http.get<any>(`${environment.auth_url}/auth/check-username`, { params: { username } }))
  }

  async sendCode(data: any) {
    return lastValueFrom(this.http.post<any>(`${environment.auth_url}/auth/send-code`, data))
  }

  async resendCode(data: any) {
    return lastValueFrom(this.http.post<any>(`${environment.auth_url}/email-confirmation/resend-code`, data))
  }

  async checkCode(data: any) {
    return lastValueFrom(this.http.post<any>(`${environment.auth_url}/email-confirmation/check-code`, data))
  }
}
