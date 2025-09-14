import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { CRUDBaseService } from '../utils/_crud-base.service'
import { IGroup } from 'src/app/shared/interfaces/auth'
import { environment } from 'src/environments/environment'

@Injectable({
  providedIn: 'root',
})
export class GroupService extends CRUDBaseService<IGroup> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.auth_url}/groups`)
  }
}
