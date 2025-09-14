import { Injectable } from '@angular/core'
import { environment } from 'src/environments/environment'
import { HttpClient } from '@angular/common/http'
import { CRUDBaseService } from '../utils/_crud-base.service'
import { List } from 'src/app/shared/models/list'
import { IPerson } from 'src/app/shared/interfaces/core'

@Injectable({
  providedIn: 'root',
})
export class PersonService extends CRUDBaseService<IPerson> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.core_url}/person`)
  }

  /** Images */
  saveImage(id: string, file: File, params?: any): Promise<List<any>> {
    const formData = new FormData()
    formData.append(`file`, file, file.name)

    if (params) for (const key in params) formData.append(key, params[key])

    return this.http.post<List<any>>(`${this.url}/${id}/images`, formData).toPromise()
  }

  async listImages(id: string): Promise<List<any>> {
    return this.http.get<List<any>>(`${this.url}/${id}/images`).toPromise()
  }

  deleteImage(id: string, key: string): Promise<any> {
    return this.http.delete<any>(`${this.url}/${id}/images`, { params: { key } }).toPromise()
  }
  /** End Images */
}
