import { Component, OnDestroy } from '@angular/core'
import { List } from 'src/app/shared/models/list'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { IMenu } from 'src/app/shared/interfaces/auth/menu'
import { LoginType } from 'src/app/shared/interfaces/auth/login'
import { debounceTime, Subscription } from 'rxjs'
import { Store } from '@ngrx/store'
import { getSettings } from '../../store/reducers'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { MenuService } from '../../services/auth/menu.service'

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnDestroy {
  menus: List<IMenu>
  mode = EnvVars.get<LoginType>('mode')
  eLoginType = LoginType

  opened: { [key: string]: boolean } = {}

  loading: { [key: string]: boolean } = {}

  subMenus: Subscription

  constructor(
    private menuService: MenuService,
    private notificationService: NzNotificationService,
    private store: Store
  ) {
    let token
    this.subMenus = this.store
      .select(getSettings)
      .pipe(debounceTime(100))
      .subscribe(settings => {
        if (settings.token != token) {
          token = settings.token
          this.loadMenus()
        }
      })
  }

  ngOnDestroy(): void {
    this.subMenus?.unsubscribe()
  }

  async loadMenus() {
    try {
      this.loading[`menu`] = true
      this.menus = await this.menuService.list({ limit: 1000 })
    } catch (err) {
      this.notificationService.warning('', 'Não foi possível carregar os menus')
    } finally {
      this.loading[`menu`] = false
    }
  }
}
