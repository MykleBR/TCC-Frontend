import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core'
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms'
import { ActivatedRoute } from '@angular/router'
import { NzNotificationService } from 'ng-zorro-antd/notification'

import { AuthService, UserService } from 'src/app/core/services/auth'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { NavigationService } from 'src/app/core/services/utils/navigation.service'
import { FormHelper } from 'src/app/shared/utils/form-helper'
import { CustomValidators } from 'src/app/shared/utils/custom-validators'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { LoginType } from 'src/app/shared/interfaces/auth/login'
import { InviteService } from 'src/app/core/services/auth/invite.service'

@Component({
  selector: 'app-user-register',
  templateUrl: './user-register.component.html',
  styleUrls: ['./user-register.component.scss']
})
export class UserRegisterComponent implements OnInit, OnChanges {
  userForm: FormGroup
  personForm: FormGroup
  addressForm: FormGroup
  google_account: any
  inviteData: any
  mode = EnvVars.get<LoginType>('mode')
  loading: { [key: string]: boolean } = {}

  @Input() person_exists = false
  @Input() cpf: string = null
  @Input() maskedEmail: string = null
  @Input() g_token: string

  @Output() loadingChange: EventEmitter<boolean> = new EventEmitter()
  @Output() goLogin: EventEmitter<boolean> = new EventEmitter()

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private userService: UserService,
    private inviteService: InviteService,
    private notificationService: NzNotificationService,
    private navigationService: NavigationService,
    public errorService: ErrorService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      passwordConfirmation: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      code: [''],
    })

    this.personForm = this.fb.group({
      name: ['', [Validators.required]],
      cpf: ['', [Validators.required, CustomValidators.cpf]],
      phone:  ['', [Validators.required]],
      birthday: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      nationality: ['', [Validators.required]],
      contacts: [''],
    })
    
    this.loadInviteToken()
    this.loadGoogleData()
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.personForm) {
      this.personForm.controls.cpf.setValue(this.cpf)

      if (this.person_exists && this.cpf)
        this.personForm.controls.cpf.disable()
      else this.personForm.controls.cpf.enable()

      this.personForm.controls.name.updateValueAndValidity()
      this.personForm.controls.cpf.updateValueAndValidity()
      this.userForm.controls.email.updateValueAndValidity()
    }

    if (changes.g_token?.currentValue && changes.g_token.currentValue !== changes.g_token.previousValue) {
      this.loadGoogleData()
    }
  }

  async loadInviteToken() {
    const token = this.route.snapshot.paramMap.get('token')
    if (!token) return

    try {
      this.loading['invite'] = true
      const data = await this.inviteService.decodeInvite(token)
      this.inviteData = data

      this.userForm.patchValue({
        email: this.inviteData.email,
      })

      this.personForm.patchValue({
        name: this.inviteData.name,
        person_type: this.inviteData.person_type,
      })

      this.userForm.controls.email.disable()
      this.personForm.controls.name.disable()
    } catch (err) {
      this.notificationService.error('Convite inválido', 'O link de convite está expirado ou incorreto.')
      this.navigationService.navigate(['/auth/login'])
    } finally {
      this.loading['invite'] = false
    }
  }

  async loadGoogleData() {
    if (this.g_token) {
      try {
        this.loading['google'] = true
        this.google_account = await this.authService.validateGoogleToken(this.g_token)
        this.userForm.patchValue({
          email: this.google_account.email
        })
        this.personForm.patchValue({
          name: this.google_account.name,
        })
        this.userForm.controls.email.disable()
        this.userForm.controls.password.disable()
        this.userForm.controls.confirmPassword.disable()
        this.userForm.controls.code.disable()
      } finally {
        this.loading['google'] = false
      }
    }
  }

  async handleCredentialResponse(response: any) {
    const token = response.credential

    try {
      this.loading['google'] = true
      const userData = await this.authService.loginWithGoogle(token, this.mode)

      const redirectUrl = this.route.snapshot.queryParamMap.get('p')

      if (!userData) {
        this.navigationService.navigate(['/auth/register'], {
          queryParams: { p: redirectUrl, g_token: token }
        })
        return
      }

      if (redirectUrl) {
        this.navigationService.navigate([decodeURIComponent(redirectUrl)])
      } else {
        this.navigationService.navigate(['/'])
      }
    } catch (error) {
      this.errorService.showErrorMessage(error)
    } finally {
      this.loading['google'] = false
    }
  }

  async create() {
    this.loading['next'] = true
    this.loadingChange.emit(true)

    const data = {
      ...this.userForm.value,
      ...this.personForm.value,
      ...this.inviteData
    }

    try {
      await this.userService.save(data)
      this.notificationService.success('Cadastro realizado com sucesso', 'Agora vocês pode fazer login.')
      this.navigationService.navigate(['/auth/login'])
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['next'] = false
      this.loadingChange.emit(false)
    }
  }
}