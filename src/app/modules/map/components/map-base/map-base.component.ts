// src/app/modules/map/components/map-base/map-base.component.ts
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Optional,
  Output,
  ViewChild,
} from '@angular/core'
import * as LEAFLET from 'leaflet'

@Component({
  selector: 'app-map-base',
  templateUrl: './map-base.component.html',
  styleUrls: ['./map-base.component.less'],
})
export class MapBaseComponent implements OnInit, AfterViewInit {
  @Input() map: LEAFLET.Map
  @Input() height = '65vh'
  @Input() controlsEnabled = true
  @Input() zoomControl = true
  @ViewChild('mapDiv') mapDiv!: ElementRef

  @Optional() @Input() layers: LEAFLET.Control.LayersObject = {}
  @Output() mapChange = new EventEmitter<LEAFLET.Map>()

  mapControls: LEAFLET.Control.Layers
  options: LEAFLET.MapOptions

  osmLayer = LEAFLET.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, id: 'OSM' })
  satellitLayer = LEAFLET.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
    id: 'Satellit',
  })

  loading: { [key: string]: boolean } = {}

  ngOnInit() {
    this.options = {
      layers: [this.osmLayer, this.satellitLayer],
      zoom: 3,
      center: LEAFLET.latLng(-15.805, -47.87354),
      zoomControl: this.zoomControl,
    }
  }

  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.map?.invalidateSize()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(this.mapDiv.nativeElement)
  }

  onMapReady(map: LEAFLET.Map) {
    setTimeout(() => map.invalidateSize())
    this.map = map

    LEAFLET.Marker.prototype.options.icon = LEAFLET.icon({
      iconSize: [25, 41],
      iconAnchor: [12.5, 41],
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-shadow.png',
    })

    const layers: any = [
      {
        OpenStreetMap: this.osmLayer,
        Satélite: this.satellitLayer,
      },
    ]

    if (Object.keys(this.layers).length > 0) {
      layers.push(this.layers)
    }

    if (this.controlsEnabled) {
      this.mapControls = LEAFLET.control.layers(...layers).addTo(this.map)
    }

    this.emitMap(this.map)
  }

  emitMap(map: LEAFLET.Map) {
    this.mapChange.emit(map)
  }
}
