import { Component, OnInit } from '@angular/core'
import * as LEAFLET from 'leaflet'
@Component({
  selector: 'app-company-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.less'],
})
export class IndexComponent implements OnInit {
  menus
  map: LEAFLET.Map

  ngOnInit(): void {
    this.loadMenus()
  }

  onTabChange(index: number) {
    if (index === 1) { // Aba do mapa
      setTimeout(() => {
        this.map.invalidateSize();
        this.map.eachLayer(layer => {
          if (layer instanceof LEAFLET.TileLayer) {
            layer.redraw();
          }
        });
      }, 500);
    }
  }

  loadMenus() {
    this.menus = [
      { name: 'Escolas', url: `./` },
      {
        name: 'Mapa das Escolas',
        url: `./companies-map`,
      },
    ]
  }
}
