// src/app/content/admin/admin.module.ts
import { NgModule } from '@angular/core'
import { CoreModule } from 'src/app/core/core.module'
import { AdminRoutes } from './admin.routing'
import { NzDividerModule } from 'ng-zorro-antd/divider'
import { NzTabsModule } from 'ng-zorro-antd/tabs'
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox'
import { NzEmptyModule } from 'ng-zorro-antd/empty'
import { NzListModule } from 'ng-zorro-antd/list'
import { NzTagModule } from 'ng-zorro-antd/tag'
import { SharedModule } from 'src/app/shared/shared.module'
import { IndexComponent } from './pages/index/index.component'

@NgModule({
  declarations: [IndexComponent],
  imports: [
    CoreModule,
    AdminRoutes,
    NzCheckboxModule,
    NzDividerModule,
    NzEmptyModule,
    NzListModule,
    NzTabsModule,
    NzTagModule,
    SharedModule,
  ],
})
export class AdminModule {}
