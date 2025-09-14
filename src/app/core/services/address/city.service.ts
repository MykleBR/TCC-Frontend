import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { environment } from 'src/environments/environment'
import { CRUDBaseService } from '../utils/_crud-base.service'
import { ICity } from 'src/app/shared/interfaces/core'

@Injectable({
  providedIn: 'root',
})
export class CityService extends CRUDBaseService<ICity> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.core_url}/city`)
  }
}
