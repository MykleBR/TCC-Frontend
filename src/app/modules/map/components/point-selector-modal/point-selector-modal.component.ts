// src/app/modules/map/components/point-selector-modal/point-selector-modal.component.ts
import { Component, Inject, OnInit } from '@angular/core'
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal'
import * as LEAFLET from 'leaflet'
import { FormControl } from '@angular/forms'
import { LEAFLET_DEFAULT_FLY_TO_DURATION, LEAFLET_DEFAULT_ZOOM_IN } from 'src/app/shared/constants/leaflet'

@Component({
  selector: 'app-point-selector-modal',
  templateUrl: './point-selector-modal.component.html',
  styleUrl: './point-selector-modal.component.less',
})
export class PointSelectorModalComponent implements OnInit {
  map: LEAFLET.Map
  point

  form: FormControl

  constructor(
    private modalRef: NzModalRef<PointSelectorModalComponent>,
    @Inject(NZ_MODAL_DATA) public data: { center: any; controlsEnabled: boolean }
  ) {
    this.form = new FormControl()
  }

  ngOnInit(): void {
    this.data
    if (this.data) {
      this.form.setValue(this.data.center)
    }
  }

  onMapChange(map: LEAFLET.Map = this.map) {
    this.map = map

    if (this.data) {
      const shape = LEAFLET.GeoJSON.coordsToLatLng(this.data?.center?.coordinates)
      this.point = LEAFLET.marker(shape, { draggable: this.data?.controlsEnabled })
      this.point.addTo(this.map)
      this.map.flyTo(shape, LEAFLET_DEFAULT_ZOOM_IN, { duration: LEAFLET_DEFAULT_FLY_TO_DURATION, animate: true })
    }

    this.map.on('click', e => {
      if (this.data.controlsEnabled) {
        this.form.setValue({ type: 'Point', coordinates: LEAFLET.GeoJSON.latLngToCoords(e.latlng) })
        this.map.panTo(e.latlng)

        if (this.point) {
          this.map.removeLayer(this.point)
        }

        this.point = LEAFLET.marker(e.latlng, { draggable: true })
        this.point.addTo(this.map)
      }
    })

    this.point.on('dragend', () => {
      if (this.data.controlsEnabled) {
        this.form.setValue({ type: 'Point', coordinates: LEAFLET.GeoJSON.latLngToCoords(this.point.getLatLng()) })
        this.map.panTo(this.point.getLatLng())
      }
    })
  }

  close(...args) {
    this.modalRef.close(...args)
  }
  save() {
    this.close(this.form.value)
  }
}
