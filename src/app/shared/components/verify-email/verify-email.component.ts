import { Component, OnInit, OnDestroy, Inject } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { NzButtonModule } from 'ng-zorro-antd/button'
import { NzFormModule } from 'ng-zorro-antd/form'
import { NzInputModule } from 'ng-zorro-antd/input'
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { AuthService } from 'src/app/core/services/auth/auth.service'
import { Subject } from 'rxjs'
import { SharedModule } from '../../shared.module'
import { CommonModule } from '@angular/common'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { RECAPTCHA_SETTINGS, RecaptchaModule, RecaptchaSettings, ReCaptchaV3Service } from 'ng-recaptcha'
import { environment } from 'src/environments/environment'

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.less'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NzFormModule,
    NzSpinModule,
    NzButtonModule,
    NzInputModule,
    SharedModule,
    CommonModule,
    RecaptchaModule,
  ],
  providers: [
    {
      provide: RECAPTCHA_SETTINGS,
      useValue: { siteKey: environment.recaptchaValue, size: 'invisible' } as RecaptchaSettings,
    },
    ReCaptchaV3Service,
  ],
})
export class VerifyEmailComponent implements OnInit, OnDestroy {
  loading = {
    submitting: false,
  }

  canResend = true
  maskedEmail = ''

  timeLeft = 60
  reinitObservable$ = new Subject<void>()

  verifyEmailForm = new FormGroup({
    verificationCode: new FormControl('', [Validators.required]),
  })

  constructor(
    @Inject(NZ_MODAL_DATA) public data: { email: string; username: string },
    private authService: AuthService,
    public errorService: ErrorService,
    private modal: NzModalRef
  ) {}

  ngOnInit(): void {
    this.maskEmail()
    this.startResendTimer()
    this.sendCode()
  }

  onCounterChange(value: number) {
    this.timeLeft = value
  }

  onCounterDone() {
    this.canResend = true
  }

  startResendTimer() {
    this.canResend = false
    this.timeLeft = 60
    this.reinitObservable$.next()
  }

  maskEmail() {
    const email = this.data.email
    const atIndex = email.indexOf('@')
    const dotIndex = email.lastIndexOf('.')
    let masked = email[0]

    for (let i = 1; i < atIndex - 1; i++) {
      masked += '*'
    }

    masked += email.substring(atIndex - 1, dotIndex) + email.substring(dotIndex)
    this.maskedEmail = masked
  }

  async sendCode() {
    try {
      this.loading.submitting = true
      await this.authService.sendCode({ email: this.data.email, username: this.data.username })
      this.canResend = false
      this.startResendTimer()
    } catch (error) {
      // Lidar com o erro aqui
      this.startResendTimer()
    } finally {
      this.loading.submitting = false
    }
  }

  async confirmEmail(recaptchaValue?) {
    if (this.verifyEmailForm.valid) {
      const code = this.verifyEmailForm.get('verificationCode').value
      try {
        this.loading['save'] = true
        await this.authService.checkCode({ code, captcha: recaptchaValue })
        this.modal.close(true)
      } catch (error) {
        this.errorService.showErrorMessage(error)
      } finally {
        this.loading['save'] = false
      }
    }
  }

  ngOnDestroy(): void {
    this.reinitObservable$.complete()
  }
}
