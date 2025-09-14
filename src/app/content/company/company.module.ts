// src/app/content/company/company.module.ts
import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { IndexComponent } from './pages/index/index.component'
import { CompanyRoutes } from './company.routing'
import { SharedModule } from 'src/app/shared/shared.module'
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { CompanyComponent } from './company.component'
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component'
import { NzButtonModule } from 'ng-zorro-antd/button'
import { NzCardModule } from 'ng-zorro-antd/card'
import { NzDividerModule } from 'ng-zorro-antd/divider'
import { NzEmptyComponent } from 'ng-zorro-antd/empty'
import { NzFormModule } from 'ng-zorro-antd/form'
import { NzGridModule } from 'ng-zorro-antd/grid'
import { NzSelectModule } from 'ng-zorro-antd/select'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { NgxMaskDirective } from 'ngx-mask'
import { CompanySelectorModule } from 'src/app/modules/company/modules/company-selector/company-selector.module'



@NgModule({
  declarations: [
    IndexComponent,
    CompanyComponent,
    AdminDashboardComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    CompanyRoutes,
    NzButtonModule,
    NzCardModule,
    NzDividerModule,
    NzEmptyComponent,
    NzFormModule,
    NzGridModule,
    NzSelectModule,
    NzCardModule,
    NgxMaskDirective,
    NzSpinModule,
    CompanySelectorModule,
    SharedModule,
  ],
})
export class CompanyModule {}
