// src/app/content/company/company.routing.ts
import { Routes, RouterModule } from '@angular/router'
import { NgModule, inject } from '@angular/core'
import { IndexComponent } from './pages/index/index.component'
import { BaseLayoutComponent } from 'src/app/core/layout/base-layout/base-layout.component'
import { Store } from '@ngrx/store'
import { CompanyGuardService } from 'src/app/core/guards/company-guard.service'
import { CompanyService } from 'src/app/core/services/auth/company.service'
import { SetStateAction } from 'src/app/core/store/state/actions'
import { CompanyComponent } from './company.component'

const companyRoutes: Routes = [

  {
    path: '',
    component: BaseLayoutComponent,
    children: [
      {
        path: ``,
        canActivate: [() => inject(CompanyGuardService).hasSelectedCompany()],
        component: CompanyComponent,
        resolve: {
          company: async () => {
            const store = inject(Store),
              companyService = inject(CompanyService)
            const company = await companyService.setCurrent('current')
            store.dispatch(new SetStateAction({ company }))
            return company
          },
        },
        children: [
          {
            path: ``,
            component: IndexComponent,
          },
          {
            path: 'administrative',
            loadChildren: () => import('./modules/administrative/administrative.module').then(m => m.AdministrativeModule),
            data: { breadcrumb: 'Administrativo' },
          },
          {
            path: 'human-resources',
            loadChildren: () => import('./modules/human-resources/human-resources.module').then(m => m.HumanResourcesModule),
            data: { breadcrumb: 'Recursos Humanos' },
          },
          {
            path: 'pedagogical',
            loadChildren: () => import('./modules/pedagogical/pedagogical.module').then(m => m.PedagogicalModule),
            data: { breadcrumb: 'Pedagogico' },
          },
          {
            path: 'finance',
            loadChildren: () => import('./modules/financial/financial.module').then(m => m.FinancialModule),
            data: { breadcrumb: 'Financeiro' },
          },
          {
            path: 'marketing',
            loadChildren: () => import('./modules/marketing/marketing.module').then(m => m.MarketingModule),
            data: { breadcrumb: 'Marketing' },
          },
          {
            path: 'infrastructure',
            loadChildren: () => import('./modules/infrastructure/infrastructure.module').then(m => m.InfrastructureModule),
            data: { breadcrumb: 'Infraestrutura' },
          },
          {
            path: `**`,
            pathMatch: `full`,
            redirectTo: `auth/login`,
          },
        ],
      },
    ],
  },
]

@NgModule({
  imports: [RouterModule.forChild(companyRoutes)],
  exports: [RouterModule],
})
export class CompanyRoutes {}
