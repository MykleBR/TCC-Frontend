// src/app/modules/company/modules/company-selector/company-selector.module.ts
import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { CompanyChooserModalComponent } from './components/company-chooser-modal/company-chooser-modal.component'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { NzButtonModule } from 'ng-zorro-antd/button'
import { NzTagModule } from 'ng-zorro-antd/tag'
import { NzModalModule } from 'ng-zorro-antd/modal'
import { NzSelectModule } from 'ng-zorro-antd/select'
import { SharedModule } from 'src/app/shared/shared.module'
import { FormsModule } from '@angular/forms'
import { NzFormModule } from 'ng-zorro-antd/form'
import { ReactiveFormsModule } from '@angular/forms'
import { CompanySelectorButtonComponent } from './components/company-selector-button/company-selector-button.component'
import { NzAvatarModule } from 'ng-zorro-antd/avatar'
import { NzCardModule } from 'ng-zorro-antd/card'

@NgModule({
  declarations: [CompanyChooserModalComponent, CompanySelectorButtonComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NzAvatarModule,
    NzButtonModule,
    NzCardModule,
    NzFormModule,
    NzModalModule,
    NzSelectModule,
    NzSpinModule,
    NzTagModule,

    SharedModule,
  ],
  exports: [CompanyChooserModalComponent, CompanySelectorButtonComponent],
})
export class CompanySelectorModule {}
