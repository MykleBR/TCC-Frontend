// src/app/content/admin/modules/company/company.module.ts
import { NgModule } from '@angular/core'
import { IndexComponent } from './pages/index/index.component'
import { DetailsComponent } from './pages/details/details.component'
import { CoreModule } from 'src/app/core/core.module'
import { CompanyRoutes } from './company.routing'
import { NzPopoverModule } from 'ng-zorro-antd/popover'
import { NzTagModule } from 'ng-zorro-antd/tag'
import { SharedModule } from 'src/app/shared/shared.module'
import { CompanyModule as mCompanyModule } from 'src/app/modules/company/company.module'
import { NzTabsModule } from 'ng-zorro-antd/tabs'
import { CompaniesListComponent } from './pages/companies-list/companies-list.component'
import { CompaniesMapComponent } from './pages/companies-map/companies-map.component'
import { MapComponent } from "src/app/shared/components/map/map.component";

@NgModule({
  declarations: [IndexComponent, DetailsComponent, CompaniesListComponent, CompaniesMapComponent],
  imports: [
    CoreModule,
    CompanyRoutes,
    NzPopoverModule,
    NzTagModule,
    SharedModule,
    mCompanyModule,
    NzTabsModule,
    MapComponent
],
})
export class CompanyModule {}
