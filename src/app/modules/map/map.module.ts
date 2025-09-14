// src/app/modules/map/map.module.ts
import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { PointSelectorModalComponent } from './components/point-selector-modal/point-selector-modal.component'
import { MapBaseComponent } from './components/map-base/map-base.component'
import { LeafletModule } from '@asymmetrik/ngx-leaflet'
import { NzModalModule } from 'ng-zorro-antd/modal'
import { NzButtonModule } from 'ng-zorro-antd/button'

@NgModule({
  declarations: [PointSelectorModalComponent, MapBaseComponent],
  imports: [CommonModule, LeafletModule, NzModalModule, NzButtonModule],
  exports: [PointSelectorModalComponent, MapBaseComponent],
})
export class MapModule {}
