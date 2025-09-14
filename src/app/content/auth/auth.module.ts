// src/app/content/auth/auth.module.ts
import { NgModule } from '@angular/core'
import { UserRegisterComponent } from './pages/user-register/user-register.component'
import { PasswordRecoverModalComponent } from './components/password-recover-modal/password-recover-modal/password-recover-modal.component'
import { CoreModule } from 'src/app/core/core.module'
import { AuthRoutes } from './auth.routing'
import { NzFormModule } from 'ng-zorro-antd/form'
import { NzInputModule } from 'ng-zorro-antd/input'
import { NzSelectModule } from 'ng-zorro-antd/select'
import { NzCardModule } from 'ng-zorro-antd/card'
import { LoginComponent } from './pages/login/login.component'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { NzTabsModule } from 'ng-zorro-antd/tabs'
import { SharedModule } from 'src/app/shared/shared.module'
import { NzRadioModule } from 'ng-zorro-antd/radio'
import { PasswordRecoveryComponent } from './pages/password-recovery/password-recovery.component'
import { NzAlertComponent } from 'ng-zorro-antd/alert'
import { NgxMaskDirective } from 'ngx-mask'
import { RECAPTCHA_SETTINGS, RecaptchaModule, RecaptchaSettings, ReCaptchaV3Service } from 'ng-recaptcha'
import { environment } from 'src/environments/environment'
import { NzDividerModule } from 'ng-zorro-antd/divider'
import { GoogleAuthComponent } from '../../shared/components/google-auth/google-auth.component'
import { AddressModule } from 'src/app/modules/address/address.module'

@NgModule({
  declarations: [UserRegisterComponent, LoginComponent, PasswordRecoverModalComponent, PasswordRecoveryComponent],
  imports: [
    CoreModule,
    AuthRoutes,
    SharedModule,
    NzDividerModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzCardModule,
    NzTabsModule,
    NzRadioModule,
    NzAlertComponent,
    NzSpinModule,
    NgxMaskDirective,
    RecaptchaModule,
    GoogleAuthComponent,
    AddressModule,
  ],
  providers: [
    {
      provide: RECAPTCHA_SETTINGS,
      useValue: { siteKey: environment.recaptchaValue, size: 'invisible' } as RecaptchaSettings,
    },
    ReCaptchaV3Service,
  ],
})
export class AuthModule {}
