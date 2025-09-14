import { Component, OnInit } from '@angular/core'
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router'
import { Store } from '@ngrx/store'
import { BehaviorSubject, Observable } from 'rxjs'
import { filter, map } from 'rxjs/operators'
import { NavigationService } from '../../services/utils/navigation.service'
import { getRoutes } from '../../store/reducers'

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.less'],
})
export class BreadcrumbComponent implements OnInit {
  cachedNames = new BehaviorSubject({})

  breadcrumbs: any[]

  constructor(
    private router: Router,
    private location: ActivatedRoute,
    private navigationService: NavigationService,
    private store: Store<any>
  ) {}

  ngOnInit(): void {
    this.store.select(getRoutes).subscribe(val => this.cachedNames.next(Object.assign(this.cachedNames.value, val)))
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => this.generateBreadcrumbs(event.url ? event.url : null))

    this.generateBreadcrumbs(this.router.url)
    this.navigationService.onBreadcrumb().subscribe(val => this.breadcrumbs.push({ title: val }))
  }

  cachedName = (key = ''): Observable<string> => {
    return this.cachedNames.pipe(map(names => names[key] ?? key))
  }

  generateBreadcrumbs(event: any) {
    this.breadcrumbs = this.getPath()
  }

  getPath() {
    let _route = this.location.snapshot.root

    const urls = [],
      paths = [{ url: `/`, title: `Home` }]

    while (_route != null) {
      urls.push(_route.url)

      const data = (_route.routeConfig || {}).data || {}

      if (data.breadcrumb) {
        const curr_path = urls
          .map(val => val.map(v => v.path).join('/'))
          .reduce((acc, val) => (val && val.length > 0 ? `${acc}/${val}` : acc), ``)

        paths.push({ title: data.breadcrumb, url: curr_path })
      }

      _route = _route.children.length > 0 ? _route.children[0] : null
    }

    return paths.length > 0 ? paths : [false]
  }
}
