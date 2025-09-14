import { Component, OnInit, ViewChild } from '@angular/core'
import { FormBuilder, FormControl, Validators } from '@angular/forms'
import { ActivatedRoute } from '@angular/router'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { NavigationService } from 'src/app/core/services/utils/navigation.service'
import { UserRegisterComponent } from '../user-register/user-register.component'
import { NzModalService } from 'ng-zorro-antd/modal'
import { PasswordRecoverModalComponent } from '../../components/password-recover-modal/password-recover-modal/password-recover-modal.component'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { LoginType } from 'src/app/shared/interfaces/auth/login'
import { AuthService } from 'src/app/core/services/auth'

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  mode = EnvVars.get<LoginType>('mode')
  modeForm: FormControl
  codeForm: FormControl
  usernameForm: FormControl
  passwordForm: FormControl
  @ViewChild('user_register') userRegisterComponent: UserRegisterComponent

  username: string
  email: string
  path: string

  loading: { [key: string]: boolean } = {}

  tabStatus: { [key: string]: number } = {
    USERNAME_IDX: 0,
    PASSWORD_IDX: 1,
    SEND_CODE_IDX: 2,
    INSERT_CODE_IDX: 3,
  }

  tabIndex = 0
  expiration = 0
  _expiration = 0

  checked_username: any = {}
  code_status = false

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private navigationService: NavigationService,
    private notificationService: NzNotificationService,
    private route: ActivatedRoute,
    public errorService: ErrorService,
    private modalService: NzModalService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.path = params[`p`]
    })

    this.usernameForm = new FormControl(null, [Validators.required])
    this.passwordForm = new FormControl(null, [Validators.required])

    this.modeForm = new FormControl('EMAIL', [Validators.required])
    this.codeForm = new FormControl(null, [Validators.required])
  }

  // @HostListener(`window:keydown.enter`, ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.key !== 'Enter') return
    if (this.tabIndex == this.tabStatus['PASSWORD_IDX']) this.login()
    else this.next()
  }

  register() {
    this.navigationService.navigate([`/auth/register`])
  }

  async login(recaptchaValue?) {
    if (!this.passwordForm.valid) {
      this.passwordForm.markAsDirty()
      return this.notificationService.warning(`Opa`, `Informe seu Usuário e Senha para prosseguir`)
    }

    this.loading['login'] = true

    try {
      await this.authService.login(this.usernameForm.value, this.passwordForm.value, recaptchaValue)
      if (window.location.pathname.startsWith('/auth')) {
        const redirectUrl = this.route.snapshot.queryParamMap.get('p')
        if (redirectUrl) {
          window.location.href = decodeURIComponent(redirectUrl)
        } else {
          this.navigationService.navigate(['/'])
        }
      }
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['login'] = false
    }
  }

  previous() {
    if (this.tabIndex == this.tabStatus['PASSWORD_IDX'] || this.tabIndex == this.tabStatus['SEND_CODE_IDX'])
      return this.goTo(this.tabStatus['USERNAME_IDX'])
    if (this.tabIndex == this.tabStatus['INSERT_CODE_IDX']) return this.goTo(this.tabStatus['SEND_CODE_IDX'])
  }

  async next() {
    if (!this.usernameForm.valid) {
      this.usernameForm.markAsDirty()
      return this.notificationService.warning(`Oops`, `Informe o CPF/CNPJ ou o email para prosseguir!`)
    }
  
    try {
      this.loading['next'] = true
  
      if (this.tabIndex == this.tabStatus['USERNAME_IDX']) {
        this.checked_username = await this.authService.checkUsername(this.usernameForm.value)
  
        if (this.checked_username.user_exists == true) {
          if (!this.checked_username.email_confirmed) {
            return this.goTo(this.tabStatus['SEND_CODE_IDX'])
          }
    
          if (this.checked_username.status === 'PD') {
          this.notificationService.warning(`Oops`, `Aguardando aprovação!`)
          }
    
          return this.goTo(this.tabStatus['PASSWORD_IDX'])
        } else {
          const link = 'www.arquidiocesano.com.br'
          return this.notificationService.warning(`Oops`, `Contate o Administrador: ${link}!`)
        }
      }
  
      if (this.tabIndex == this.tabStatus['SEND_CODE_IDX']) {
        await this.authService.sendCode({ username: this.checked_username.username, mode: this.modeForm.value })
        return this.goTo(this.tabStatus['INSERT_CODE_IDX'])
      }
  
      if (this.tabIndex == this.tabStatus['INSERT_CODE_IDX']) {
        if (!this.codeForm.valid) {
          return this.notificationService.warning(`Oops`, `Informe o código!`)
        }
  
        this.code_status = await this.authService.checkCode({
          username: this.checked_username.username,
          code: this.codeForm.value,
        })
  
        if (!this.code_status) {
          return this.notificationService.warning(`Oops`, `Código inválido!`)
        }
  
      }
      return this.navigationService.navigate(['/auth/register'])
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['next'] = false
    }
  }
  

  openRecoverModal() {
    this.modalService.create({
      nzTitle: `Recuperação de senha`,
      nzContent: PasswordRecoverModalComponent,
      nzData: {
        username: this.checked_username.username,
        email: this.checked_username.email,
      },
      nzFooter: null,
    })
  }

  async create() {
    await this.userRegisterComponent.create()
  }

  async resendCode() {
    if (!this.checked_username.username) return this.notificationService.warning(`Oops`, `CPF/CNPJ não informado`)

    this.loading['resend'] = true
    this.expiration = 10
    try {
      await this.authService.resendCode({ username: this.checked_username.username })
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['resend'] = false
    }
  }

  goTo(idx) {
    if (this.tabIndex == idx) return

    this.tabIndex = idx
  }

  checkExpiration() {
    this.expiration = 0
  }

  changeSaveLoading(value) {
    this.loading['save'] = value
  }

  async handleCredentialResponse(response: any) {
    const token = response.credential
    try {
      this.loading['google'] = true
      const userData = await this.authService.loginWithGoogle(token, this.mode)

      const redirectUrl = this.route.snapshot.queryParamMap.get('p')

      if (!userData) {
        this.navigationService.navigate(['/auth/register'], { queryParams: { p: redirectUrl, g_token: token } })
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
}
