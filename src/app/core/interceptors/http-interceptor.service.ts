import { Injectable } from '@angular/core'
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http'
import { from, Observable, throwError } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { select, Store } from '@ngrx/store'
import * as Reducers from 'src/app/core/store/reducers'
import { AuthService } from '../services/auth/auth.service'

@Injectable({
  providedIn: 'root',
})
export class HttpInterceptorService implements HttpInterceptor {
  token: string
  exp_token: number

  constructor(
    private store: Store<any>,
    private authService: AuthService
  ) {
    this.store.pipe(select(Reducers.getSettings)).subscribe(state => {
      this.token = state.token
      this.exp_token = state.token_expiration
    })
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.headers.get('skip')) return next.handle(req)

    const headers = {}
    let authReq = null

    for (const header of req.headers.keys()) {
      headers[header] = req.headers.get(header)
    }

    // Adiciona Authorization apenas se houver token válido
    if (!headers['authorization']) headers['authorization'] = `bearer ${this.token}` || ''

    authReq = req.clone({
      setHeaders: headers,
    })

    return next.handle(authReq).pipe(
      catchError((err: HttpErrorResponse) => {
        const error = err.error || err.statusText
        return throwError(() => error)
      })
    )
  }
}
