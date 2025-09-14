import { Injectable } from '@angular/core'
import { environment } from 'src/environments/environment'
import { HttpClient } from '@angular/common/http'
import { CRUDBaseService } from '../utils/_crud-base.service'
import { UserPerson } from 'src/app/shared/models/auth'
import { List } from 'src/app/shared/models/list'
import { lastValueFrom } from 'rxjs'
import { ICompany } from 'src/app/shared/interfaces/auth'
import { PermissionsBin } from 'src/app/shared/interfaces/auth'

@Injectable({
  providedIn: 'root',
})
export class UserService extends CRUDBaseService<UserPerson> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.auth_url}/users`)
  }

  async hasPermission(permissions: Array<{ key: string; permission: PermissionsBin }>, product?: string) {
    const perm = await this.listPermissions({
      ...(product && { product }),
    })
    return permissions
      ?.map(({ key, permission }) => (perm[key] & permission) > 0)
      .reduce((acc, value) => acc && value, true)
  }

  listPermissions(params?): Promise<{ [key: string]: number }> {
    return lastValueFrom(
      this.http.get<{ [key: string]: number }>(`${environment.auth_url}/users/permissions`, { params })
    )
  }

  listCompanies(params): Promise<List<ICompany>> {
    return this.http.get<List<ICompany>>(`${environment.auth_url}/users/companies`, { params }).toPromise()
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
