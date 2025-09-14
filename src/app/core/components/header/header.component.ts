import { Component, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { getState } from '../../store/reducers'
import { SetStateAction } from '../../store/state/actions'

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.less'],
})
export class HeaderComponent implements OnInit {
  isMobileView = false
  isMobileMenuOpen = false

  constructor(private store: Store<any>) {}

  ngOnInit(): void {
    this.store.select(getState).subscribe(state => {
      this.isMobileMenuOpen = state.isMobileMenuOpen
      this.isMobileView = state.isMobileView
    })
  }

  toggleMobileMenu() {
    this.store.dispatch(new SetStateAction({ isMobileMenuOpen: !this.isMobileMenuOpen }))
  }
}
