import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { environment } from 'src/environments/environment'
import { ReadOnlyBaseService } from '../utils/_read-only-base.service'
import { IMenu } from 'src/app/shared/interfaces/auth'

@Injectable({
  providedIn: 'root',
})
export class MenuService extends ReadOnlyBaseService<IMenu> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.auth_url}/menus`)
  }
}
