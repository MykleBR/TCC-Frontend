import { HttpClient } from '@angular/common/http'
import { BehaviorSubject, lastValueFrom } from 'rxjs'
import { List } from 'src/app/shared/models/list'

export class ReadOnlyBaseService<T> {
  constructor(
    protected http: HttpClient,
    protected url: string,
    protected key: string = `id`
  ) {}

  protected _current = new BehaviorSubject<T>(null)
  onSetCurrent?: (obj: T) => void

  async setCurrent(id, params = {}) {
    try {
      if (!this._current.value || this._current.value[this.key] != id) {
        const obj = await this.get(id, params)
        this._current.next(obj)
      }
      return this._current.value
    } finally {
      this.onSetCurrent && this.onSetCurrent(this._current.value)
    }
  }

  reloadCurrent() {
    this._current.next(this._current.value)
  }

  resetCurrent(obj = null) {
    this._current.next(obj)
  }

  get current() {
    return this._current.asObservable()
  }

  get(id: string | number, params?): Promise<T> {
    return lastValueFrom(this.http.get<T>(`${this.url}/${id}`, { params }))
  }

  list(params = {}): Promise<List<T>> {
    if (!params[`limit`]) params[`limit`] = 10
    return lastValueFrom(this.http.get<List<T>>(`${this.url}`, { params }))
  }
}
