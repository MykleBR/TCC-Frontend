import { Component, Inject, OnInit, QueryList } from '@angular/core'
import { FormControl } from '@angular/forms'
import { LoginType } from 'src/app/shared/interfaces/auth'
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { NavigationService } from 'src/app/core/services/utils/navigation.service'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { FormHelper } from 'src/app/shared/utils/form-helper'
import { CompanyService } from 'src/app/core/services/auth/company.service'
import { AddressService } from 'src/app/core/services/address/address.service'

@Component({
  selector: 'app-company-editor',
  templateUrl: './company-editor.component.html',
  styleUrls: ['./company-editor.component.less'],
})
export class CompanyEditorComponent implements OnInit {
  tabIndex: number
  location: string

  companyForm: FormControl
  addressForm: FormControl

  mode = EnvVars.get<LoginType>('mode')
  controls = []
  eLoginType = LoginType
  loading: { [key: string]: boolean } = {}

  constructor(
    @Inject(NZ_MODAL_DATA) private data: { id: string },
    private companyService: CompanyService,
    private addressService: AddressService,
    private navigationService: NavigationService,
    private modalRef: NzModalRef<CompanyEditorComponent>,
    public errorService: ErrorService
  ) {
    this.companyForm = new FormControl({})
    this.addressForm = new FormControl()
    this.location = this.location || window.location.pathname
  }

  ngOnInit(): void {
    this.controls = [this.companyForm, this.addressForm]
    this.loadData()
    this.goTo(0)
  }

  async loadData() {
    const id_company = this.data.id
    if (!this.data) {
      return
    }
    if (!id_company) {
      return
    }
    try {
      this.loading['data'] = true
      const company = await this.companyService.get(id_company)
      const address = await this.addressService.get(company.address_id)
      this.companyForm.patchValue(company)
      this.addressForm.patchValue(address)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['data'] = false
    }
  }

  async save() {
    try {
      this.loading['data'] = true

      const register = {
        ...this.companyForm.value,
        ...this.addressForm.value,
      }

      if (EnvVars.isAdminMode()) {
        Object.assign(register)
      }

      const address = await this.addressService.save(this.addressForm.value)
      const company = await this.companyService.save({ ...this.companyForm.value, address_id: address.id })

      this.close(company)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['data'] = false
    }
  }

  close(...args) {
    this.modalRef.close(...args)
  }

  previous() {
    this.goTo(this.tabIndex - 1)
  }

  next() {
    if (this.tabIndex == -1) this.tabIndex = 0
    if (this.isValid(this.tabIndex)) return this.goTo(this.tabIndex + 1)
    const form = this.tabIndex < this.controls.length ? this.controls[this.tabIndex] : null
    if (form) FormHelper.markAllAsDirty(form)
    this.errorService.showErrorMessage({ message: 'Complete os dados para prosseguir' })
  }

  isValid(idx: number) {
    return this.controls.filter((_, i) => i <= idx).reduce((acc, val) => acc && val.valid, true)
  }

  getTabIdx(allTabs: QueryList<any>, tab: any) {
    return allTabs.toArray().indexOf(tab)
  }

  goTo(idx) {
    this.tabIndex = idx
    this.navigationService.addQueryParams({ beTab: this.tabIndex })
  }
}
