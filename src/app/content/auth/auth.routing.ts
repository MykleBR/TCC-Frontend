// src/app/content/auth/auth.routing.ts
import { Routes, RouterModule } from '@angular/router'
import { NgModule } from '@angular/core'
import { LoginComponent } from './pages/login/login.component'
import { PasswordRecoveryComponent } from './pages/password-recovery/password-recovery.component'
import { UserRegisterComponent } from './pages/user-register/user-register.component'

const authRoutes: Routes = [
  {
    path: `login`,
    component: LoginComponent,
  },
  {
    path: `register/:token`,
    component: UserRegisterComponent,
  },
  {
    path: `password-recovery/:token`,
    component: PasswordRecoveryComponent,
  },
]

@NgModule({
  imports: [RouterModule.forChild(authRoutes)],
  exports: [RouterModule],
})
export class AuthRoutes {}
