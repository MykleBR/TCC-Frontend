import { Injectable } from '@angular/core'
import { environment } from 'src/environments/environment'
import { HttpClient } from '@angular/common/http'
import { CRUDBaseService } from '../utils/_crud-base.service'
import { IInvite } from 'src/app/shared/interfaces/auth'
import { lastValueFrom } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class InviteService extends CRUDBaseService<IInvite> {
  constructor(protected http: HttpClient) {
    super(http, `${environment.auth_url}/invite`)
  }

  decodeInvite(token: string) {
    return lastValueFrom(this.http.post(`${this.url}/decode`, { token }))
  }

  invite(data) {
    return lastValueFrom(this.http.post(`${this.url}`, data))
  }

  resendInvite(id: string) {
    return lastValueFrom(this.http.post(`${this.url}/${id}/resend`, {}))
  }

  removeInvite(id: string, params?) {
    return lastValueFrom(this.http.delete(`${this.url}/${id}`, { body: params }))
  }

}

