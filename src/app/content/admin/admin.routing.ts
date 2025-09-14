// src/app/content/admin/admin.routing.ts
import { Routes, RouterModule } from '@angular/router'
import { NgModule, inject } from '@angular/core'
import { IndexComponent } from './pages/index/index.component'
import { BaseLayoutComponent } from 'src/app/core/layout/base-layout/base-layout.component'
import { AuthService } from 'src/app/core/services/auth'
import { UserRole } from 'src/app/shared/interfaces'

const adminRoutes: Routes = [
  {
    path: ``,
    component: BaseLayoutComponent,
    canActivate: [() => inject(AuthService).hasRole(UserRole.ADMIN)],
    children: [
      {
        path: ``,
        component: IndexComponent,
      },
      {
        path: `companies`,
        loadChildren: () => import('./modules/company/company.module').then(m => m.CompanyModule),
      },
      {
        path: `**`,
        pathMatch: `full`,
        redirectTo: `auth/login`,
      },
    ],
  },
  {
    path: `**`,
    pathMatch: `full`,
    redirectTo: `auth/login`,
  },
]

@NgModule({
  imports: [RouterModule.forChild(adminRoutes)],
  exports: [RouterModule],
})
export class AdminRoutes {}
