import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { environment } from 'src/environments/environment'
import { CRUDBaseService } from '../utils/_crud-base.service'
import { lastValueFrom } from 'rxjs'
import { ICompany, IUserCompany } from 'src/app/shared/interfaces'
import { List } from 'src/app/shared/models/list'

@Injectable({
  providedIn: 'root',
})
export class CompanyService extends CRUDBaseService<ICompany & {company}> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.auth_url}/companies`)
  }


  invite(data) {
    return lastValueFrom(this.http.post(`${this.url}/invitation`, data))
  }

  listMap(params = {}) {
    return lastValueFrom(
      this.http.get<Array<{ id: string; companies: Array<{ name: string }>; center: any }>>(`${this.url}/map`, {
        params,
      })
    )
  }

  getSummary(params = {}) {
    return lastValueFrom(this.http.get(`${this.url}/summary`, { params }))
  }


  
}
