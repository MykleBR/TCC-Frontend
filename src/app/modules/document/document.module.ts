import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { CoreModule } from 'src/app/core/core.module'
import { NzFormModule } from 'ng-zorro-antd/form'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { NzSelectModule } from 'ng-zorro-antd/select'
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask'
import { MapModule } from '../map/map.module'
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions'
import { SharedModule } from 'src/app/shared/shared.module'
import { DocumentDetailsComponent } from './components/document-details/document-details.component'
import { DocumentFormComponent } from './components/document-form/document-form.component'

@NgModule({
  declarations: [DocumentFormComponent, DocumentDetailsComponent],
  imports: [
    CommonModule,
    CoreModule,
    NzFormModule,
    NzSpinModule,
    NzSelectModule,
    NgxMaskDirective,
    NzDescriptionsModule,
    NgxMaskPipe,
    SharedModule,
  ],
  exports: [DocumentFormComponent, DocumentDetailsComponent],
  providers: [provideNgxMask()],
})
export class DocumentModule {}
