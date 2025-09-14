import { Component, Inject } from '@angular/core'
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal'
import { FormGroup, FormControl } from '@angular/forms'
import { NotificationService } from 'src/app/core/services/utils/notification.service'
import { Logger } from 'src/app/shared/utils/logger'
import { AuthService } from 'src/app/core/services/auth/auth.service'

@Component({
  selector: 'app-password-recover-modal',
  templateUrl: './password-recover-modal.component.html',
  styleUrl: './password-recover-modal.component.less',
})
export class PasswordRecoverModalComponent {
  form: FormGroup
  loading: { [key: string]: boolean } = {}

  constructor(
    @Inject(NZ_MODAL_DATA) public data: { email: string; cnpjf: string },
    private authService: AuthService,
    private notificationService: NotificationService,
    private modalRef: NzModalRef
  ) {
    this.form = new FormGroup({
      emailForm: new FormControl(''),
    })
  }

  async recoverPassword(recaptchaValue?) {
    try {
      this.loading['save'] = true
      const formData = { email: this.form.get('emailForm').value, cnpjf: this.data.cnpjf, recaptcha: recaptchaValue }
      if (!formData.email) {
        return this.notificationService.showErrorMessage('Preencha o campo email')
      }
      const response = await this.authService.passwordRecovery(formData.email, formData.cnpjf, recaptchaValue)
      this.notificationService.showSuccessMessage('O email para redefinir a senha foi enviado com sucesso')
      this.close()
      Logger.log(response)
    } catch (error) {
      this.notificationService.showErrorMessage('Ocorreu um erro ao enviar o email')
    } finally {
      this.loading['save'] = false
    }
  }
  close(...args) {
    this.modalRef.close(...args)
  }
}
