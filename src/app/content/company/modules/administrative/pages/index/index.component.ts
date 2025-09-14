import { Component, OnInit } from '@angular/core'
import { PermissionCompany, PermissionsBin } from 'src/app/shared/interfaces/auth'
import PermissionLoaderComponent from 'src/app/shared/extends/permission-loader'

@Component({
  selector: 'app-admin-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.less'],
})
export class IndexComponent extends PermissionLoaderComponent implements OnInit {
  readonly BASE_PATH = '/administrative'
  menus

  constructor() {
    super()
  }

  ngOnInit(): void {
    this.loadMenus()
  }

  permissionsLoaded(): void {
    this.loadMenus()
  }

  loadMenus() {
    this.menus = [
      { name: 'Detalhes', url: `${this.BASE_PATH}/details` },
      { name: 'Accessos', url: `${this.BASE_PATH}/access`, key: PermissionCompany.ADMINISTRATIVE },
    ]
  }
}
