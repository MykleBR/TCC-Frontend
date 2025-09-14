import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { environment } from 'src/environments/environment'
import { CRUDBaseService } from '../utils/_crud-base.service'
import { IPermission } from 'src/app/shared/interfaces/auth'

@Injectable({
  providedIn: 'root',
})
export class PermissionService extends CRUDBaseService<IPermission> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.auth_url}/permissions`)
  }
}
