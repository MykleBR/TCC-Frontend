import { Component, Input, OnInit } from '@angular/core'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms'
import { NotificationService } from 'src/app/core/services/utils/notification.service'
import { Router } from '@angular/router'

@Component({
  selector: 'app-password-recovery',
  templateUrl: './password-recovery.component.html',
  styleUrls: ['./password-recovery.component.less'],
})
export class PasswordRecoveryComponent implements OnInit {
  @Input() token: string
  validToken = true
  passwordForm: FormGroup
  countdown = 5
  loading: { [key: string]: boolean } = {}

  constructor(
    // private authService: AuthService,
    private errorService: ErrorService,
    private formBuilder: FormBuilder,
    private notificationService: NotificationService,
    private route: Router
  ) {
    this.passwordForm = new FormGroup({
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      confirmPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
    })
  }

  checkPasswords(group: FormGroup) {
    const pass = group.get('password').value
    const confirmPass = group.get('confirmPassword').value
    return pass === confirmPass ? null : { notSame: true }
  }

  ngOnInit(): void {
    this.loadData()
  }

  async loadData() {
    try {
      // await this.authService.clarify(this.token)
      this.validToken = true
    } catch (error) {
      this.validToken = false
      this.errorService.showErrorMessage(error)
      this.startCountdown()
    }
  }

  startCountdown() {
    const interval = setInterval(() => {
      if (this.countdown > 0) {
        this.countdown--
      } else {
        clearInterval(interval)
        this.route.navigate(['/auth/login'])
      }
    }, 1000)
  }

  async onSubmit(recaptchaValue?) {
    try {
      this.loading['save'] = true
      if (this.passwordForm.valid) {
        const passwordData = { ...this.passwordForm.value, captcha: recaptchaValue }
        // await this.authService.changePassword(passwordData, this.token)
        this.notificationService.showSuccessMessage('Senha alterada com sucesso!')
        this.route.navigate(['/auth/login'])
      }
    } catch (error) {
      this.errorService.showErrorMessage(error)
    } finally {
      this.loading['save'] = false
    }
  }
}
