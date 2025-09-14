import { Component, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { List } from 'src/app/shared/models/list'
import { UserPerson } from 'src/app/shared/models/auth'
import { AuthService, UserService } from '../../services/auth'
import { getState } from '../../store/reducers'
import { NzNotificationService } from 'ng-zorro-antd/notification'

@Component({
  selector: 'app-user-topbar',
  templateUrl: './user-topbar.component.html',
  styleUrls: ['./user-topbar.component.scss'],
})
export class UserTopbarComponent {
  user: UserPerson

  notifications: Array<any>

  name: string
  images: List<any>

  loading: { [key: string]: boolean } = {}

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private notificationService: NzNotificationService,
    private store: Store
  ) {
    this.store.select(getState).subscribe(val => this.setUser(val.user))
  }

  async setUser(user: UserPerson) {
    this.user = user

    if (this.user) {
      this.name = this.user?.name ? this.user.name.split(' ')[0].toLowerCase() : null
      // this.loadImages()
    } else this.images = { rows: [], count: 0 }
  }

  async loadImages() {
    try {
      this.loading['image'] = true
      this.images = await this.userService.listImages(this.user.id)
    } catch (err) {
      this.notificationService.warning('', 'Não foi possível carregas as imagens')
    } finally {
      this.loading['image'] = true
    }
  }

  logout() {
    this.authService.logout()
  }
}
