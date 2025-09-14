import { Injectable } from '@angular/core'
import { lastValueFrom } from 'rxjs'
import { NzModalService } from 'ng-zorro-antd/modal'
import { AuthService } from '../services/auth'
import { NavigationService } from '../services/utils/navigation.service'
import { VerifyEmailComponent } from 'src/app/shared/components/verify-email/verify-email.component'

@Injectable({
  providedIn: 'root',
})
export class AuthGuardService {
  constructor(
    private authService: AuthService,
    private modalService: NzModalService,
    private navigationService: NavigationService
  ) {}

  async isLoggedIn() {
    if (await this.authService.isLoggedIn()) {
      const user = this.authService.getUserValue()

      if (!user.email_confirmed) {
        const confirmed: boolean = await lastValueFrom(
          this.modalService.create({
            nzTitle: 'Confirmação de Email Necessária',
            nzContent: VerifyEmailComponent,
            nzFooter: null,
            nzData: {
              email: user.email,
              username: user.username,
            },
          }).afterClose
        )
        if (!confirmed) {
          this.authService.logout()
          return false
        }
        return true
      }
      return true
    }

    this.navigationService.navigate(['/auth/login'], {
      queryParams: { p: `${window.location.pathname}${window.location.search}` },
    })

    return false
  }
}
