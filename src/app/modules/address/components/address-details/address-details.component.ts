import { Component, Input, OnChanges } from '@angular/core'

import PermissionLoaderComponent from 'src/app/shared/extends/permission-loader'
import { Logger } from 'src/app/shared/utils/logger'
import * as LEAFLET from 'leaflet'
import { NzModalService } from 'ng-zorro-antd/modal'
import { PointSelectorModalComponent } from 'src/app/modules/map/components/point-selector-modal/point-selector-modal.component'

import { LEAFLET_DEFAULT_FLY_TO_DURATION, LEAFLET_DEFAULT_ZOOM_IN } from 'src/app/shared/constants/leaflet'
import { Observable } from 'rxjs'
import { AddressService } from 'src/app/core/services/address/address.service'
import { IAddress } from 'src/app/shared/interfaces'

@Component({
  selector: 'app-address-details',
  templateUrl: './address-details.component.html',
  styleUrl: './address-details.component.less',
})
export class AddressDetailsComponent extends PermissionLoaderComponent implements OnChanges {
  loading: { [key: string]: boolean } = {}
  map: LEAFLET.Map
  centerLayer: any

  @Input() id: string
  @Input() watcher: Observable<void>
  @Input() editable: boolean
  address: IAddress

  constructor(
    private addressService: AddressService,
    private modalService: NzModalService
  ) {
    super()
  }

  ngOnInit() {
    this.subscriptions['watcher'] = this.watcher.subscribe(() => {
      this.loadData()
    })
  }

  ngOnChanges() {
    this.loadData()
  }
  onMapChange(map) {
    this.map = map
    this.setCenter()
  }
  async loadData() {
    if (!this.id) {
      return
    }
    try {
      this.loading['data'] = true
      this.address = await this.addressService.get(this.id, { include: `city.state.country` })
      if (this.address?.center) {
        this.setCenter()
      }
    } catch (err) {
      Logger.log(err)
    } finally {
      this.loading['data'] = false
    }
  }

  openMap() {
    this.modalService.create({
      nzContent: PointSelectorModalComponent,
      nzData: { center: this.address?.center, controlsEnabled: false },
    })
  }

  setCenter(center = this.address?.center) {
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
  tplCondition(data) {
    let observationIsTrue = false
    let val: boolean

    for (const phone of data) {
      if (phone.notes) {
        if (!observationIsTrue) {
          observationIsTrue = true
          return true
        } else {
          val = false
        }
      } else {
        val = false
      }
    }
    return val
  }
}
