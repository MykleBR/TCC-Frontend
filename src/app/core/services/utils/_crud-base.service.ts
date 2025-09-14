import { HttpClient } from '@angular/common/http'
import { ReadOnlyBaseService } from './_read-only-base.service'
import { lastValueFrom } from 'rxjs'

export class CRUDBaseService<T> extends ReadOnlyBaseService<T> {
  constructor(
    protected http: HttpClient,
    protected url: string,
    protected key: string = `id`
  ) {
    super(http, url, key)
  }

  save(data: Partial<T> & { [key: string]: unknown }, file?: File): Promise<T> {
    let _data

    if (file) {
      const formData = new FormData()
      if (data) {
        for (const key in data) {
          if (data[key] != null) {
            formData.append(key, `${data[key]}`)
          }
        }
      }
      formData.append(`file`, file, file.name)
      _data = formData
    } else _data = data

    if (!data[this.key]) return lastValueFrom(this.http.post<T>(`${this.url}`, _data))
    return lastValueFrom(this.http.put<T>(`${this.url}/${data[this.key]}`, _data))
  }

  delete(id, params?): Promise<number> {
    return lastValueFrom(this.http.delete<number>(`${this.url}/${id}`, { body: params }))
  }
}
