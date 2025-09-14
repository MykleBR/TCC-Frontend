// src/app/modules/company/company.module.ts
import { NgModule } from '@angular/core'
import { CompanyEditorComponent } from './components/company-editor/company-editor.component'
import { CompanyDetailsComponent } from './pages/company-details/company-details.component'
import { CoreModule } from 'src/app/core/core.module'
import { NzAvatarModule } from 'ng-zorro-antd/avatar'
import { NzTagModule } from 'ng-zorro-antd/tag'
import { SharedModule } from 'src/app/shared/shared.module'
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions'
import { NzTabsModule } from 'ng-zorro-antd/tabs'
import { NzListModule } from 'ng-zorro-antd/list'
import { NzDividerModule } from 'ng-zorro-antd/divider'
import { NzMenuModule } from 'ng-zorro-antd/menu'
import { NzToolTipModule } from 'ng-zorro-antd/tooltip'
import { NzPopoverModule } from 'ng-zorro-antd/popover'
import { DetailsFormComponent } from './components/company-editor/components/details-form/details-form.component'
import { NzButtonModule } from 'ng-zorro-antd/button'
import { NzSelectModule } from 'ng-zorro-antd/select'
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox'
import { DetailsTabComponent } from './pages/company-details/components/details-tab/details-tab.component'
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { NzCardModule } from 'ng-zorro-antd/card'
import { NzTableModule } from 'ng-zorro-antd/table'
import { NzInputModule } from 'ng-zorro-antd/input'
import { NzFormModule } from 'ng-zorro-antd/form'
import { ReactiveFormsModule } from '@angular/forms'
import { CompanyUsersComponent } from './pages/company-details/components/company-users/company-users.component'
import { AddressModule } from '../address/address.module'
import { NzCollapseModule } from 'ng-zorro-antd/collapse'
import { NzIconModule } from 'ng-zorro-antd/icon'
import { NzRadioModule } from 'ng-zorro-antd/radio'
import { NzSwitchModule } from 'ng-zorro-antd/switch'

@NgModule({
  declarations: [
    CompanyEditorComponent,
    CompanyDetailsComponent,
    DetailsFormComponent,
    DetailsTabComponent,
    CompanyUsersComponent,
  ],
  imports: [
    CoreModule,
    ReactiveFormsModule,
    NzInputModule,
    SharedModule,
    NzButtonModule,
    NzAvatarModule,
    NzDescriptionsModule,
    NzDividerModule,
    NzListModule,
    NzMenuModule,
    NzPopoverModule,
    NzTabsModule,
    NzTagModule,
    NzToolTipModule,
    NzSelectModule,
    NzSpinModule,
    NzCheckboxModule,
    NzDatePickerModule,
    NzCardModule,
    NzTableModule,
    NzFormModule,
    AddressModule,
    NzCollapseModule,
    NzRadioModule,
    NzSwitchModule,
    NzIconModule,
],
  exports: [CompanyEditorComponent, CompanyDetailsComponent],
})
export class CompanyModule {}
