import { Injectable } from '@angular/core'
import { NzNotificationService } from 'ng-zorro-antd/notification'

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  constructor(private notification: NzNotificationService) {}

  showSuccessMessage(content: string) {
    this.notification.success('', content)
  }

  showErrorMessage(content: string) {
    this.notification.error('', content)
  }

  showWarningMessage(content: string) {
    this.notification.warning('', content)
  }

  showInfoMessage(content: string) {
    this.notification.info('', content)
  }
}
