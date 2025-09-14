import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { environment } from 'src/environments/environment'
import { CRUDBaseService } from '../utils/_crud-base.service'
import { IAddress } from 'src/app/shared/interfaces'

@Injectable({
  providedIn: 'root',
})
export class AddressService extends CRUDBaseService<IAddress> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.core_url}/address`)
  }

  getGeoCoding(params: { street: string; number: string; city: string; district: string; postal_code: string }) {
    return this.http.get(`${environment.auth_url}/address/geocoding`, { params }).toPromise()
  }
  update(id_address: string, data: any) {
    return this.http.put(`${environment.auth_url}/address/${id_address}`, data).toPromise()
  }

  findByCep(cep: string): Promise<IAddress> {
    return this.http.get<IAddress>(`${environment.auth_url}/viacep/cep`, { params: { cep } }).toPromise()
  }

  findByAddress(params): Promise<IAddress[]> {
    return this.http.get<IAddress[]>(`${environment.auth_url}/viacep/address`, { params }).toPromise()
  }
}
