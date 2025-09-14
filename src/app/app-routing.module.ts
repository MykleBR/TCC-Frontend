// src/app/app-routing.module.ts
import { NgModule, inject } from '@angular/core'
import { Routes, RouterModule } from '@angular/router'
import { CoreModule } from './core/core.module'
import { AppPreloader } from './app-routing-loader'
import { EmptyLayoutComponent } from './core/layout/empty-layout/empty-layout.component'
import { LoginType } from './shared/interfaces/auth/login'
import { environment } from 'src/environments/environment'
import { AuthGuardService } from './core/guards/auth-guard.service'


const routes: Routes = [
  {
    path: `auth`,
    component: EmptyLayoutComponent,
    loadChildren: () => import('src/app/content/auth/auth.module').then(m => m.AuthModule),
  },
  {
    path: '',
    canActivate: [() => inject(AuthGuardService).isLoggedIn()],
    children: [
      {
        path: '',
        loadChildren: () => {
          switch (environment.mode) {
            case LoginType.ADMIN:
              return import('src/app/content/admin/admin.module').then(m => m.AdminModule)
            case LoginType.COMPANY:
              return import('src/app/content/company/company.module').then(m => m.CompanyModule)
            default:
              throw ''
          }
        },
      },
    ],
  },
]

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: AppPreloader,
      bindToComponentInputs: true,
      paramsInheritanceStrategy: 'always',
    }),
    CoreModule,
  ],
  exports: [RouterModule],
  providers: [AppPreloader],
})
export class AppRoutingModule {}
