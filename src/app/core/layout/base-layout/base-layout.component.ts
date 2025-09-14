import { Component, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { LoginType } from 'src/app/shared/interfaces/auth/login'
import { getState } from '../../store/reducers'
import { ErrorService } from '../../services/utils/error.service'
import { SetStateAction } from '../../store/state/actions'
import { environment } from 'src/environments/environment'

@Component({
  selector: 'app-base-layout',
  templateUrl: './base-layout.component.html',
  styleUrls: ['./base-layout.component.scss'],
})
export class BaseLayoutComponent implements OnInit {
  isMobileView: boolean
  isMobileMenuOpen: boolean

  mode: string = environment.mode

  eLoginType = LoginType
  missingInfo: any[]

  loading: { [key: string]: boolean } = {}
  params: { [key: string]: string } = {}

  constructor(
    private store: Store,
    // private personService: PersonService,
    public errorService: ErrorService
  ) {
    this.store.select(getState).subscribe(state => {
      this.isMobileMenuOpen = state.isMobileMenuOpen
      this.isMobileView = state.isMobileView
    })
  }

  ngOnInit(): void {
    if (this.mode == LoginType.NONE) {
      this.loadMissing()
    }
  }

  toggleMobileMenu() {
    this.store.dispatch(new SetStateAction({ isMobileMenuOpen: !this.isMobileMenuOpen }))
  }

  message_text: string
  message_type: string
  message_link: string

  async loadMissing() {
    try {
      this.loading[`missing_info`] = true
      // this.missingInfo = await this.personService.checkMissingInfo(this.user.id)
      if (this.missingInfo.length) {
        this.message_link = this.missingInfo.map(v => v.tabmodal).sort()[0]
        this.message_type = this.missingInfo.reduce(
          (acc, val) => (acc != `error` ? (acc != `warning` ? (val.required ? `error` : `warning`) : acc) : acc),
          ``
        )
        this.message_text = this.missingInfo
          .sort((a, b) => (a.required ? a : b))
          .map(v => v.name)
          .join(`, `)
      }

      this.params = {}

      if (this.message_link == '') {
        Object.assign(this.params, { modalEditor: 'details', tab: null })
      } else if (this.message_link == 'documents') {
        Object.assign(this.params, { tab: this.message_link })
      } else {
        Object.assign(this.params, { modalEditor: this.message_link, tab: null })
      }
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading[`missing_info`] = false
    }
  }
}
