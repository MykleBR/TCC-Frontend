import { Component, OnInit } from '@angular/core'
import { FormBuilder, FormGroup, Validators } from '@angular/forms'
import { NzModalRef } from 'ng-zorro-antd/modal'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { AddressService } from 'src/app/core/services/address/address.service'
import { CityService } from 'src/app/core/services/address/city.service'
import { IAddress } from 'src/app/shared/interfaces'
import { List } from 'src/app/shared/models/list'

@Component({
  selector: 'app-cep-finder',
  templateUrl: './cep-finder.component.html',
  styleUrls: ['./cep-finder.component.scss'],
})
export class CepFinderComponent implements OnInit {
  addressForm: FormGroup

  addresses: IAddress[] = []
  cities: List<any>

  loading: { [key: string]: boolean } = {}
  timeouts: { [key: string]: any } = {}

  constructor(
    private fb: FormBuilder,
    private modalRef: NzModalRef<CepFinderComponent>,
    private addressService: AddressService,
    private cityService: CityService,
    private notificationService: NzNotificationService
  ) {}

  ngOnInit(): void {
    this.addressForm = this.fb.group({
      street: [null, [Validators.required, Validators.minLength(3)]],
      id_city: [null, null],
    })
  }

  async search() {
    if (!this.addressForm.valid) return this.notificationService.info(`Info`, `Complete os dados para continuar`)

    this.addresses = await this.addressService.findByAddress(this.addressForm.value)
  }

  choose(data) {
    this.modalRef.close(data)
  }

  close() {
    this.modalRef.close()
  }

  searchCities(event) {
    if (this.timeouts[`cities`]) clearTimeout(this.timeouts[`cities`])

    this.loading[`cities_search`] = true

    this.timeouts[`cities`] = setTimeout(async () => {
      this.cities = await this.cityService.list({ 'name.iLike': `%${event}%`, include: `state` })
      this.loading[`cities_search`] = false
    }, 400)
  }
}
