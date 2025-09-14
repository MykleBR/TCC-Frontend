// src/app/content/company/company.component.ts
import { Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { Store } from '@ngrx/store'
import { NzModalService } from 'ng-zorro-antd/modal'
import { filter } from 'rxjs'
import { PermissionManagerService } from 'src/app/core/services/utils/permission-manager.service'
import { getSettings } from 'src/app/core/store/reducers'

@Component({
  selector: 'app-company-wrapper',
  template: '<router-outlet></router-outlet>',
})
export class CompanyComponent {
  constructor(
    private store: Store,
    private permissionManager: PermissionManagerService,
  ) {
    let _id_company, _role
    this.store
      .select(getSettings)
      .pipe(filter(({  id_company, role }) => _id_company != id_company || _role != role))
      .subscribe(({  id_company, role }) => {
        _id_company = id_company
        _role = role

        this.permissionManager.reloadPermissions()
      })
  }
}
