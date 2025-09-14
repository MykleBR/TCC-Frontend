// src/app/modules/company/modules/company-selector/components/company-selector-button/company-selector-button.component.ts
import { Component } from '@angular/core'
import { NzModalService } from 'ng-zorro-antd/modal'
import { Subscription } from 'rxjs'
import { CompanyChooserModalComponent } from '../company-chooser-modal/company-chooser-modal.component'
import { Store } from '@ngrx/store'
import { getSettings, getState } from 'src/app/core/store/reducers'
import { ICompany, IUserCompany } from 'src/app/shared/interfaces/auth'
import { List } from 'src/app/shared/models/list'

@Component({
  selector: 'app-company-selector-button',
  templateUrl: './company-selector-button.component.html',
  styleUrl: './company-selector-button.component.less',
})
export class CompanySelectorButtonComponent {
  company: ICompany
  subModule: Subscription
  subCompany: Subscription
  companies: List<ICompany>
  companiesLoaded = false

  constructor(
    private modalService: NzModalService,
    private store: Store
  ) {
    this.subCompany = this.store.select(getState).subscribe(val => {
      this.company = val.company
    })
  }

  openSelectorModal() {
    this.modalService
      .create({
        nzTitle: 'Selecionar escritório e módulo',
        nzContent: CompanyChooserModalComponent,
        nzClosable: true,
        nzFooter: null,
        nzMaskClosable: false,
        nzData: { id_company: this.company?.id },
      })
      .afterClose.subscribe(data => data && setTimeout(() => window.location.reload(), 500))
  }
}
