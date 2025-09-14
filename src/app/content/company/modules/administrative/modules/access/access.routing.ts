// src/app/content/company/modules/admin/modules/access/access.routing.ts
import { Routes, RouterModule } from '@angular/router'
import { NgModule, inject } from '@angular/core'
import { IndexComponent } from './pages/index/index.component'
import { UsersComponent } from './pages/users/users.component'
import { GroupsComponent } from './pages/groups/groups.component'
import { PermissionGuardService } from 'src/app/core/guards/permission-guard.service'
import { PermissionCompany, PermissionsBin } from 'src/app/shared/interfaces'

const adminAccessRoutes: Routes = [
  {
    path: '',
    canActivate: [
      () =>
        inject(PermissionGuardService).hasPermissions([
          { key: PermissionCompany.ADMINISTRATIVE_ACCESS, permission: PermissionsBin.scr_READ },
        ]),
    ],
    component: IndexComponent,
    children: [
      {
        path: 'users',
        component: UsersComponent,
        data: { breadcrumb: 'Usuários' },
      },
      {
        path: 'groups',
        component: GroupsComponent,
        data: { breadcrumb: 'Grupos' },
      },
      {
        path: '**',
        pathMatch: 'full',
        redirectTo: 'groups',
      },
    ],
  },
]

@NgModule({
  imports: [RouterModule.forChild(adminAccessRoutes)],
  exports: [RouterModule],
})
export class AccessRoutes {}
