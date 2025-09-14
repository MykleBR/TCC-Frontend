// src/app/content/company/modules/admin/admin.routing.ts
import { Routes, RouterModule } from '@angular/router'
import { NgModule } from '@angular/core'
import { IndexComponent } from './pages/index/index.component'
import { CompanyDetailsComponent } from 'src/app/modules/company/pages/company-details/company-details.component'

const administrativeRoutes: Routes = [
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
        path: `access`,
        loadChildren: () => import('./modules/access/access.module').then(m => m.AccessModule),
        data: { breadcrumb: 'Accessos' },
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
  imports: [RouterModule.forChild(administrativeRoutes)],
  exports: [RouterModule],
})
export class AdministrativeRoutes {}
