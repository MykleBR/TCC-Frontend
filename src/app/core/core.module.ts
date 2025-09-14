// src/app/core/core.module.ts
import { NgModule, ModuleWithProviders } from '@angular/core'
import { CommonModule } from '@angular/common'
import { BaseLayoutComponent } from './layout/base-layout/base-layout.component'
import { EmptyLayoutComponent } from './layout/empty-layout/empty-layout.component'
import { HeaderComponent } from './components/header/header.component'
import { SidebarComponent } from './components/sidebar/sidebar.component'
import { FooterComponent } from './components/footer/footer.component'
import { SubHeaderComponent } from './components/sub-header/sub-header.component'
import { RouterModule } from '@angular/router'
import { ReactiveFormsModule, FormsModule } from '@angular/forms'
import { NzCardModule } from 'ng-zorro-antd/card'
import { NzDrawerModule } from 'ng-zorro-antd/drawer'
import { NzDropDownModule } from 'ng-zorro-antd/dropdown'
import { NzIconModule } from 'ng-zorro-antd/icon'
import { NzLayoutModule } from 'ng-zorro-antd/layout'
import { NzMenuModule } from 'ng-zorro-antd/menu'
import { NzModalModule } from 'ng-zorro-antd/modal'
import { NzNotificationModule } from 'ng-zorro-antd/notification'
import { MenuItemComponent } from './components/menu-item/menu-item.component'
import { HTTP_INTERCEPTORS } from '@angular/common/http'
import { HttpInterceptorService } from './interceptors/http-interceptor.service'
import { NzButtonModule } from 'ng-zorro-antd/button'
import { UserTopbarComponent } from './components/user-topbar/user-topbar.component'
import {
  PerfectScrollbarConfigInterface,
  PerfectScrollbarModule,
  PERFECT_SCROLLBAR_CONFIG,
} from 'ngx-om-perfect-scrollbar'
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb'
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component'
import { NzEmptyModule } from 'ng-zorro-antd/empty'
import { NzFormModule } from 'ng-zorro-antd/form'
import { NzGridModule } from 'ng-zorro-antd/grid'
import { NzInputModule } from 'ng-zorro-antd/input'
import { NzPaginationModule } from 'ng-zorro-antd/pagination'
import { NzSelectModule } from 'ng-zorro-antd/select'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { NzTableModule } from 'ng-zorro-antd/table'
import { NzToolTipModule } from 'ng-zorro-antd/tooltip'
import { NzAvatarModule } from 'ng-zorro-antd/avatar'
import { NzBadgeModule } from 'ng-zorro-antd/badge'
import { NzImageModule } from 'ng-zorro-antd/image'
import { NzListModule } from 'ng-zorro-antd/list'
import { NgxCurrencyDirective } from 'ngx-currency'
import { ScrollingModule } from '@angular/cdk/scrolling'
import { ClipboardModule } from '@angular/cdk/clipboard'
import { provideNgxMask } from 'ngx-mask'

const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true,
  wheelPropagation: false,
}

@NgModule({
  declarations: [
    BaseLayoutComponent,
    EmptyLayoutComponent,
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    SubHeaderComponent,
    MenuItemComponent,
    UserTopbarComponent,
    BreadcrumbComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    NzAvatarModule,
    NzBadgeModule,
    NzBreadCrumbModule,
    NzButtonModule,
    NzCardModule,
    NzDrawerModule,
    NzDropDownModule,
    NzEmptyModule,
    NzIconModule,
    NzImageModule,
    NzLayoutModule,
    NzListModule,
    NzMenuModule,
    NzModalModule,
    NzNotificationModule,
    NzToolTipModule,
    NgxCurrencyDirective,
    ClipboardModule,
    ScrollingModule,
    PerfectScrollbarModule,
  ],
  exports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    NzButtonModule,
    NzCardModule,
    NzEmptyModule,
    NzFormModule,
    NzGridModule,
    NzIconModule,
    NzInputModule,
    NzImageModule,
    NzModalModule,
    NzNotificationModule,
    NzPaginationModule,
    NzSelectModule,
    NzSpinModule,
    NzTableModule,
    NzToolTipModule,
    NzDropDownModule,
    NgxCurrencyDirective,
    ClipboardModule,
    PerfectScrollbarModule,
    HeaderComponent,
    SidebarComponent,
    MenuItemComponent,
    UserTopbarComponent,
    BreadcrumbComponent,
  ],
  providers: [{ provide: PERFECT_SCROLLBAR_CONFIG, useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG }, provideNgxMask()],
})
export class CoreModule {
  static forRoot(): ModuleWithProviders<CoreModule> {
    return {
      ngModule: CoreModule,
      providers: [{ provide: HTTP_INTERCEPTORS, useClass: HttpInterceptorService, multi: true }],
    }
  }
}
