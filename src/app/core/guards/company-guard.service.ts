import { Injectable } from '@angular/core'
import { CompanyService } from '../services/auth/company.service'
import { Store } from '@ngrx/store'
import { getSettings } from '../store/reducers'
import { firstValueFrom, lastValueFrom } from 'rxjs'
import { NzModalService } from 'ng-zorro-antd/modal'
import { AuthService, UserService } from '../services/auth'
import { SetSettingAction } from '../store/settings/actions'
import { CompanyChooserModalComponent } from 'src/app/modules/company/modules/company-selector/components/company-chooser-modal/company-chooser-modal.component'

@Injectable({
  providedIn: 'root',
})
export class CompanyGuardService {
  constructor(
    private authService: AuthService,
    private companyService: CompanyService,
    private modalService: NzModalService,
    private store: Store,
  ) {}

  async hasSelectedCompany() {
    let { id_company } = await firstValueFrom(this.store.select(getSettings))
    const companies = await this.companyService.list()

    if (id_company && !companies.rows.find(s => s.company.id_company == id_company)) {
      id_company = null
    }

    if (id_company) {
      await this.authService.updateToken({ id_company })
      this.store.dispatch(new SetSettingAction({ id_company }))
      return true
    }

    if (!id_company) {
      const response = await lastValueFrom(
        this.modalService.create({
          nzTitle: 'Selecionar Instituição',
          nzContent: CompanyChooserModalComponent,
          nzFooter: null,
          nzData: { companies, id_company },
        }).afterClose
      )

      if (response) {
        const { id_company } = response
        this.store.dispatch(new SetSettingAction({ id_company }))
      }

      return !!response
    }
    return false
  }
}
