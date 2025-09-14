// src/app/modules/company/pages/company-details/company-details.component.ts
import { Component, Input, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { LoginType, ICompany } from 'src/app/shared/interfaces/auth'
import { NzModalService } from 'ng-zorro-antd/modal'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { getSettings } from 'src/app/core/store/reducers'
import PermissionLoaderComponent from 'src/app/shared/extends/permission-loader'
import { CompanyEditorComponent } from '../../components/company-editor/company-editor.component'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { CompanyService } from 'src/app/core/services/auth/company.service'
import { ActivatedRoute } from '@angular/router'

@Component({
  selector: 'app-company-details',
  templateUrl: './company-details.component.html',
  styleUrls: ['./company-details.component.less'],
})
export class CompanyDetailsComponent extends PermissionLoaderComponent {
  @Input() id_company
  _id: string

  mode = EnvVars.get<LoginType>('mode')
  company: ICompany
  eLoginType = LoginType

  checked = false

  loading: { [key: string]: boolean } = {}

  constructor(
    private route: ActivatedRoute,
    private modalService: NzModalService,
    private companyService: CompanyService,
    private store: Store<any>,
    public errorService: ErrorService,
  ) {
    super()
    this.subscriptions['company'] = this.companyService.current.subscribe(company => {
      if (!company || !company.id) return
    
      this.id_company = company.id
      this.loadData()
    })
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id_company = params['id_company']
      if (this.id_company) {
        this.loadData()
      }
    })
  }

  async loadData() {
    try {
      this.loading['data'] = true
      this.company = await this.companyService.get(this.id_company)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['data'] = false
    }
  }

  edit(id?: string) {
    this.modalService
      .create({
        nzTitle: `Editar Escritório`,
        nzContent: CompanyEditorComponent,
        nzFooter: null,
        nzData: { id: id },
      })
      .afterClose.subscribe(id => {
        if (id) {
          this.companyService.resetCurrent(id)
          this.loadData()
        }
      })
  }
}
