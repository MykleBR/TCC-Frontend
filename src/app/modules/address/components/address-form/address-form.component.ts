import { Component } from '@angular/core'
import {
  AbstractControl,
  ControlValueAccessor,
  FormControl,
  FormGroup,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
  Validators,
} from '@angular/forms'
import { PointSelectorModalComponent } from 'src/app/modules/map/components/point-selector-modal/point-selector-modal.component'
import * as LEAFLET from 'leaflet'
import { FormHelper } from 'src/app/shared/utils/form-helper'
import { NzModalService } from 'ng-zorro-antd/modal'
import { CepFinderComponent } from 'src/app/shared/components/address-finder/components/cep-finder/cep-finder.component'
import { List } from 'src/app/shared/models/list'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { debounceTime } from 'rxjs'
import { LEAFLET_DEFAULT_FLY_TO_DURATION, LEAFLET_DEFAULT_ZOOM_IN } from 'src/app/shared/constants/leaflet'
import { AddressService } from 'src/app/core/services/address/address.service'
import { CityService } from 'src/app/core/services/address/city.service'
import { IAddress, ICity } from 'src/app/shared/interfaces'

@Component({
  selector: 'app-address-form',
  templateUrl: './address-form.component.html',
  styleUrl: './address-form.component.less',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: AddressFormComponent, multi: true },
    { provide: NG_VALIDATORS, useExisting: AddressFormComponent, multi: true },
  ],
})
export class AddressFormComponent implements ControlValueAccessor, Validator {
  formGroup: FormGroup
  coordinates: any
  lastHash: string

  outValue: IAddress

  cities: List<ICity>

  onChange: (val?: any) => void
  onTouched: () => void

  loading: { [key: string]: boolean } = {}
  timeouts: { [key: string]: any } = {}

  map: LEAFLET.Map
  centerLayer

  constructor(
    private addressService: AddressService,
    private cityService: CityService,
    private modalService: NzModalService,
    public errorService: ErrorService
  ) {
    this.formGroup = new FormGroup({
      id: new FormControl({ value: null, disabled: true }),
      postal_code: new FormControl(null, Validators.required),
      street: new FormControl(null, Validators.required),
      number: new FormControl(null, Validators.required),
      complement: new FormControl(null, null),
      reference: new FormControl(null, null),
      district: new FormControl(null, Validators.required),
      id_city: new FormControl(null, Validators.required),
      city: new FormControl(null, Validators.required),
      center: new FormControl(null, null),
    })
    this.formGroup.controls.center.valueChanges.subscribe(val => this.setCenter(val))
    this.formGroup.controls.postal_code.valueChanges.subscribe(val => this.postalCodeChange(val))
    this.formGroup.controls.city.addValidators((ctrl: AbstractControl) =>
      ctrl.value || this.formGroup.controls.id_city.valid ? null : { required: true }
    )
    this.formGroup.controls.city.valueChanges.subscribe(val => this.setCity(val))

    this.formGroup.valueChanges.pipe(debounceTime(500)).subscribe(async () => {
      if (this.formGroup.valid && !this.loading['postal_code']) {
        const { postal_code, street, number, district, city } = this.formGroup.value
        const adressHash = `${postal_code}-${street}-${number}-${district}-${city?.name}`.toLowerCase()
        if (this.lastHash !== adressHash) {
          await this.findAddress()

          this.lastHash = adressHash
        }
      }
      this.handleChange()
    })
  }

  onMapChange = map => {
    this.map = map
    this.setCenter()
  }
  async findAddress() {
    try {
      this.loading['postal_code'] = true
      if (this.formGroup.valid) {
        this.coordinates = await this.addressService.getGeoCoding({
          postal_code: this.formGroup.value.postal_code,
          street: this.formGroup.value.street,
          city: this.formGroup.value.city.name,
          number: this.formGroup.value.number,
          district: this.formGroup.value.district,
        })
        this.formGroup.controls.center.setValue(this.coordinates)
      }
    } catch (error) {
      this.errorService.showErrorMessage(error)
    } finally {
      this.loading['postal_code'] = false
    }
  }

  async loadData() {
    try {
      this.loading['data'] = true;
  
      const cityName = this.formGroup.value.city.name;
  
      const query = {
        'name.iLike': cityName,  // Passando o filtro para 'name.ilike'
        limit: '10',             // Limite de 10 resultados
      };
  
      // Chamando o serviço de listagem de cidades com o filtro
      this.cities = await this.cityService.list(query);
  
      // Atualiza o formulário com o primeiro resultado
      if (this.cities.rows.length > 0) {
        this.formGroup.controls.city.setValue(this.cities.rows[0]);
      }
    } catch (err) {
      this.errorService.showErrorMessage(err);
    } finally {
      this.loading['data'] = false;
    }
  }
  
  setCenter(center = this.formGroup.value.center) {
    if (!this.map || !center) {
      return
    }

    const full_shape = LEAFLET.GeoJSON.coordsToLatLng(center.coordinates)

    if (this.centerLayer) {
      this.map.removeLayer(this.centerLayer)
    }

    this.centerLayer = LEAFLET.marker(full_shape)
    this.centerLayer.addTo(this.map)

    this.map.flyTo(full_shape, LEAFLET_DEFAULT_ZOOM_IN, { duration: LEAFLET_DEFAULT_FLY_TO_DURATION, animate: true })
  }

  setAddress(address: IAddress, force = false) {
    if (!address) {
      const addrReg = {
        street: null,
        number: null,
        complement: null,
        district: null,
        id_city: null,
        city: null,
      }

      this.formGroup.setValue(Object.assign(this.formGroup.value, addrReg))

      this.formGroup.updateValueAndValidity()

      return this.formGroup.controls.postal_code.setErrors({ not_found: true })
    }

    if (address.id) {
      this.cities = { rows: [address.city], count: 1 }
      this.formGroup.controls.city.setValue(address.city, { emitEvent: false })
    }

    const addrReg = {
      street : address.street,
      number : address.number,
      district : address.district,
      complement : address.complement,
      city : address.city,
      state : address.state,
      country : address.country,
      postal_code : address.postal_code,
      center : address.center
    } as IAddress

    const postal_code = address.postal_code?.replaceAll(/\D/g, '')
    if (this.formGroup.controls.postal_code.value != postal_code) {
      this.formGroup.controls.postal_code.setValue(postal_code, { emitEvent: false })
    }

    this.formGroup.patchValue(addrReg)
    this.formGroup.updateValueAndValidity()
  }

  async postalCodeChange(event: string) {
    if (!event || event.length != 8) return

    if (event == this.formGroup.value.postal_code) return

    try {
      this.loading['postal_code'] = true
      const address = await this.addressService.findByCep(event)
      if (address === null) {
        this.formGroup.controls.postal_code.setErrors({ not_found: true })
        this.formGroup.patchValue({
          street: null,
          number: null,
          district: null,
          id_city: null,
          city: null,
          center: null,
          complement: null,
          reference: null,
        })
        return
      } else {
        this.setAddress(address)
      }
    } catch (error) {
      this.errorService.showErrorMessage(error)
    } finally {
      this.loading['postal_code'] = false
    }
  }

  searchCities(event) {
    if (this.timeouts[`cities`]) clearTimeout(this.timeouts[`cities`])

    this.loading[`cities_search`] = true

    this.timeouts[`cities`] = setTimeout(async () => {
      this.cities = await this.cityService.list({ 'name.iLike': `%${event}%`, include: `state` })
      this.loading[`cities_search`] = false
    }, 400)
  }

  searchCep() {
    this.modalService
      .create({
        nzTitle: `Buscar CEP`,
        nzContent: CepFinderComponent,
        nzFooter: null,
        nzData: {},
      })
      .afterClose.subscribe(data => {
        if (data) {
          this.setAddress(data, true)
        }
      })
  }

  handleChange() {
    const value = this.formGroup.value ?? {}
    if (this.formGroup.touched) {
      this.onTouched && this.onTouched()
    }
    this.onChange && this.onChange(value)
  }

  setCity(city: any) {
    this.formGroup.controls.id_city.setValue(city?.id, { emitEvent: false })
    if (this.outValue) {
      this.outValue.city = city
    }
  }

  openPointSelector() {
    this.modalService
      .create({
        nzTitle: `Selecionar Ponto`,
        nzContent: PointSelectorModalComponent,
        nzData: { center: this.formGroup.value.center, controlsEnabled: true },
      })
      .afterClose.subscribe(val => val && this.formGroup.controls.center.setValue(val))
  }

  writeValue(address: IAddress): void {
    this.outValue = address
    if (address) {
      if (address.id) {
        this.formGroup.controls.id.enable()
        this.formGroup.controls.id.setValue(address.id, { emitEvent: false })
      }
      this.setAddress(address)
      this.loadData()
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn
  }

  setDisabledState(isDisabled: boolean): void {
    if (isDisabled) {
      this.formGroup.enabled && this.formGroup.disable()
    } else {
      this.formGroup.disabled && this.formGroup.enable()
    }
  }
  validate(control: AbstractControl<any, any>): ValidationErrors {
    if (control.touched && !this.formGroup.dirty) {
      FormHelper.markAllAsDirty(this.formGroup)
    }
    return this.formGroup.valid ? null : { invalid: true }
  }
}
