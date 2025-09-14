import { Location } from '@angular/common'
import { Injectable } from '@angular/core'
import { NavigationExtras, Router } from '@angular/router'
import { Subject } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class NavigationService {
  subBreadcrumb: Subject<string> = new Subject()

  constructor(
    private router: Router,
    private location: Location
  ) {}

  navigate(url: any[], parameters?: NavigationExtras): Promise<boolean> {
    return this.router.navigate(url, parameters)
  }

  navigateBack() {
    return this.location.back()
  }

  refresh() {
    window.location.reload()
  }

  onBreadcrumb() {
    return this.subBreadcrumb.asObservable()
  }

  addBreadcrumb(value: string) {
    this.subBreadcrumb.next(value)
  }

  addQueryParams(queryParams: { [key: string]: string | number | string[] }) {
    return this.router.navigate([], {
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    })
  }

  getQueryParam(key: string) {
    return this.router.parseUrl(this.router.url).queryParamMap.get(key)
  }
}
