// src/app/app.component.ts
import { AfterViewInit, Component, HostListener, OnInit } from '@angular/core'
import { NavigationCancel, NavigationEnd, NavigationStart, Router } from '@angular/router'
import { Store } from '@ngrx/store'
import { getSettings, getState } from './core/store/reducers'
import { SetStateAction } from './core/store/state/actions'

@Component({
  selector: 'body[psBody]',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.less'],
})
export class AppComponent implements OnInit, AfterViewInit {
  loading = true
  currView: boolean

  constructor(
    private store: Store<any>,
    private router: Router,
  ) {

    this.store.select(getState).subscribe(state => {
      this.currView = state.isMobileView
    })
  }

  ngOnInit() {
    this.onResize()
  }

  ngAfterViewInit() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loading = true
      } else if (event instanceof NavigationEnd || event instanceof NavigationCancel) {
        this.loading = false
      }
    })
  }

  @HostListener('window:resize', ['$event'])
  onResize(event?) {
    const view = window.innerWidth < 996
    if (this.currView != null && this.currView != view) {
      this.store.dispatch(new SetStateAction({ isMobileView: view }))
    }
  }
}
