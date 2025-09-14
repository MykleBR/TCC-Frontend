import { Component, ElementRef, NgZone, ViewChild } from '@angular/core'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import PermissionLoaderComponent from 'src/app/shared/extends/permission-loader'
import * as LEAFLET from 'leaflet'

@Component({
  selector: 'app-companies-map',
  templateUrl: './companies-map.component.html',
  styleUrls: ['./companies-map.component.less'],
})
export class CompaniesMapComponent extends PermissionLoaderComponent {
  companies: any

  map: LEAFLET.Map
  layers = {
    Escritorios: LEAFLET.layerGroup(),
  }
  companiesLayer: LEAFLET.Layer

  constructor(
    // private companyService: CompanyService,
    private zone: NgZone,
    public errorService: ErrorService
  ) {
    super()
    this.loadData()
  }

  async loadData() {
    try {
      this.loading['companies'] = true
      // this.companies = await this.companyService.listMap()

      this.addToMap()
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['companies'] = false
    }
  }

  mapChange(map: LEAFLET.Map) {
    this.map = map
    this.addToMap()
  }

  addToMap() {
    if (!this.map || !this.companies) {
      return
    }

    const features = this.companies.map(val => ({
      type: `Feature`,
      geometry: val.center,
      properties: val,
    }))

    const layer = LEAFLET.geoJSON(features, {
      onEachFeature: this.onEachFeature.bind(this),
      style: this.style.bind(this),
    })

    const bounds = layer.getBounds()
    layer.addTo(this.layers['Escritorios'])

    this.map.flyToBounds(bounds)

    this.layers['Escritorios'].addTo(this.map)
    this.loading['companies'] = false
  }

  onEachFeature({ geometry, properties }, layer) {
    layer.on('click', () => {
      const coordinates = (geometry as any).coordinates
      this.zone.run(() => {
        this.popupLot = properties
        this.map.flyTo(LEAFLET.GeoJSON.coordsToLatLng(coordinates))
      })
    })
  }

  style({ properties }) {
    return { color: properties.regularization ? '#43a047' : '#757575', fillOpacity: 0.4 }
  }

  @ViewChild('popupDetails', { static: false }) popupDetails!: ElementRef
  popupLot: any
}
