// src/app/content/company/modules/admin/admin.module.ts
import { NgModule } from '@angular/core'
import { IndexComponent } from './pages/index/index.component'
import { CoreModule } from 'src/app/core/core.module'
import { HumanResourcesRoutes } from './human-resources.routing'
import { DetailsComponent } from './pages/details/details.component'
import { NzMenuModule } from 'ng-zorro-antd/menu'
import { CompanyModule as mCompanyModule } from 'src/app/modules/company/company.module'

@NgModule({
  declarations: [IndexComponent, DetailsComponent],
  imports: [CoreModule, HumanResourcesRoutes, NzMenuModule, mCompanyModule],
})
export class HumanResourcesModule {}
