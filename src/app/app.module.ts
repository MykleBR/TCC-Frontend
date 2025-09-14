// src/app/app.module.ts
import { BrowserModule } from '@angular/platform-browser'
import { DEFAULT_CURRENCY_CODE, LOCALE_ID, NgModule } from '@angular/core'
import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { FormsModule } from '@angular/forms'
import { HttpClientModule } from '@angular/common/http'
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'
import { registerLocaleData } from '@angular/common'
import pt from '@angular/common/locales/pt'
import { CoreModule } from './core/core.module'
import { StoreModule } from '@ngrx/store'
import { StoreRouterConnectingModule } from '@ngrx/router-store'
import { reducers, metaReducers } from './core/store/reducers'
import { RouterModule } from '@angular/router'
import { NzConfig, NZ_CONFIG } from 'ng-zorro-antd/core/config'
import { NZ_ICONS } from 'ng-zorro-antd/icon'
import { IconDefinition } from '@ant-design/icons-angular'
import * as AllIcons from '@ant-design/icons-angular/icons'
import { NgxCurrencyInputMode, provideEnvironmentNgxCurrency } from 'ngx-currency'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { NgxEchartsModule } from 'ngx-echarts';

registerLocaleData(pt)

const antDesignIcons = AllIcons as {
  [key: string]: IconDefinition
}
const icons: IconDefinition[] = Object.keys(antDesignIcons).map(key => antDesignIcons[key])

const ngZorroConfig: NzConfig = {
  notification: {
    nzPlacement: `bottomLeft`,
  },
}

export const customCurrencyMaskConfig = {
  align: 'left',
  allowNegative: true,
  allowZero: true,
  decimal: ',',
  precision: 2,
  prefix: '',
  suffix: '',
  thousands: '.',
  nullable: true,
  min: null,
  max: null,
  inputMode: NgxCurrencyInputMode.Financial,
}

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    RouterModule,
    StoreModule.forRoot(reducers, { metaReducers }),
    StoreRouterConnectingModule.forRoot(),
    NzSpinModule,
    CoreModule.forRoot(),
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts'),
    }),
  ],
  providers: [
    { provide: NZ_ICONS, useValue: icons },
    { provide: NZ_CONFIG, useValue: ngZorroConfig },
    { provide: LOCALE_ID, useValue: 'pt_BR' },
    {
      provide: DEFAULT_CURRENCY_CODE,
      useValue: 'BRL',
    },
    provideEnvironmentNgxCurrency(customCurrencyMaskConfig),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
