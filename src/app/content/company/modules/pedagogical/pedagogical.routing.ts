// src/app/content/company/modules/admin/admin.routing.ts
import { Routes, RouterModule } from '@angular/router'
import { NgModule } from '@angular/core'
import { CompanyDetailsComponent } from 'src/app/modules/company/pages/company-details/company-details.component'
import { IndexComponent } from './pages/index/index.component'

const pedagogicalRoutes: Routes = [
  {
    path: ``,
    component: IndexComponent,
    children: [
      {
        path: `details`,
        component: CompanyDetailsComponent,
        data: { breadcrumb: 'Detalhes' },
      },
      {
        path: '**',
        pathMatch: 'full',
        redirectTo: 'details',
      },
    ],
  },
]

@NgModule({
  imports: [RouterModule.forChild(pedagogicalRoutes)],
  exports: [RouterModule],
})
export class PedagogicalRoutes {}
