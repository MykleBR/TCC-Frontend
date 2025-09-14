import { NgModule } from '@angular/core'
import { NzListModule } from 'ng-zorro-antd/list'
import { CoreModule } from 'src/app/core/core.module'
import { SharedModule } from '../../shared.module'
import { AddressFinderComponent } from './components/address-finder/address-finder.component'
import { CepFinderComponent } from './components/cep-finder/cep-finder.component'

@NgModule({
  declarations: [AddressFinderComponent, CepFinderComponent],
  imports: [CoreModule, NzListModule, SharedModule],
  exports: [AddressFinderComponent, CepFinderComponent],
})
export class AddressFinderModule {}
