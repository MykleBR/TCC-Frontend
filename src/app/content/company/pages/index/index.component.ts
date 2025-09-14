// src/app/content/company/pages/index/index.component.ts
import { Component } from '@angular/core'
import { Store } from '@ngrx/store'
import { getSettings } from 'src/app/core/store/reducers'

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.less'],
})
export class IndexComponent {

  constructor(private store: Store) {

  }
}
