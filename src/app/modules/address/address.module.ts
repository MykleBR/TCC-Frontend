import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { CoreModule } from 'src/app/core/core.module'
import { AddressFinderModule } from 'src/app/shared/components/address-finder/address-finder.module'
import { NzFormModule } from 'ng-zorro-antd/form'
import { NzSpinModule } from 'ng-zorro-antd/spin'
import { NzSelectModule } from 'ng-zorro-antd/select'
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask'
import { MapModule } from '../map/map.module'
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions'
import { SharedModule } from 'src/app/shared/shared.module'
import { AddressDetailsComponent } from './components/address-details/address-details.component'
import { AddressFormComponent } from './components/address-form/address-form.component'

@NgModule({
  declarations: [AddressFormComponent, AddressDetailsComponent],
  imports: [
    CommonModule,
    CoreModule,
    AddressFinderModule,
    NzFormModule,
    NzSpinModule,
    NzSelectModule,
    NgxMaskDirective,
    MapModule,
    NzDescriptionsModule,
    NgxMaskPipe,
    SharedModule,
  ],
  exports: [AddressFormComponent, AddressDetailsComponent],
  providers: [provideNgxMask()],
})
export class AddressModule {}
