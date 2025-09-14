// src/app/content/admin/modules/company/company.routing.ts
import { Routes, RouterModule, ActivatedRouteSnapshot } from '@angular/router'
import { inject, NgModule } from '@angular/core'
import { IndexComponent } from './pages/index/index.component'
import { CompanyDetailsComponent } from 'src/app/modules/company/pages/company-details/company-details.component'
import { CompanyUsersComponent } from 'src/app/modules/company/pages/company-details/components/company-users/company-users.component'
import { DetailsTabComponent } from 'src/app/modules/company/pages/company-details/components/details-tab/details-tab.component'
import { CompaniesListComponent } from './pages/companies-list/companies-list.component'
import { CompaniesMapComponent } from './pages/companies-map/companies-map.component'


const companyRoutes: Routes = [
  {
    path: ``,
    component: IndexComponent,
    children: [
      {
        path: ``,
        component: CompaniesListComponent,
      },
      {
        path: `companies-map`,
        component: CompaniesMapComponent,
      },
    ],
  },
  {
    path: `:id_company`,
    component: CompanyDetailsComponent,
    children: [
      {
        path: ``,
        component: DetailsTabComponent,
      },
      {
        path: `users`,
        component: CompanyUsersComponent,
      },
    ],
  },
]

@NgModule({
  imports: [RouterModule.forChild(companyRoutes)],
  exports: [RouterModule],
})
export class CompanyRoutes {}
