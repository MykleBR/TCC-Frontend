import { Component, OnInit } from '@angular/core'
import { FormControl, FormGroup } from '@angular/forms'
import { ICompany } from 'src/app/shared/interfaces/auth/company'
import { NzModalService } from 'ng-zorro-antd/modal'
import { debounceTime } from 'rxjs'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { NavigationService } from 'src/app/core/services/utils/navigation.service'
import { CompanyEditorComponent } from 'src/app/modules/company/components/company-editor/company-editor.component'
import { List } from 'src/app/shared/models/list'
import { CompanyService } from 'src/app/core/services/auth/company.service'
@Component({
  selector: 'app-companies-list',
  templateUrl: './companies-list.component.html',
  styleUrl: './companies-list.component.less',
})
export class CompaniesListComponent implements OnInit {
  companies: List<ICompany>
  menus
  searcherForm: FormGroup

  pageIdx = 1
  pageSize = 20

  loading: { [key: string]: boolean } = {}

  constructor(
    private modalService: NzModalService,
    private companyService: CompanyService,
    public errorService: ErrorService,
    private navigationService: NavigationService
  ) {
    this.searcherForm = new FormGroup({
      name: new FormControl(null),
    })
    this.searcherForm.valueChanges.pipe(debounceTime(400)).subscribe(val => {
      this.pageIdx = 1
      this.loadData()
    })
  }

  ngOnInit(): void {
    this.loadData()
  }

  async loadData(filters = {}) {
    try {
      this.loading['data'] = true


      Object.assign(filters, {
        limit: this.pageSize,
        offset: (this.pageIdx - 1) * this.pageSize,
        order: 'name',
      })

      const response = await this.companyService.list(filters)
      this.companies = {
        rows: response.rows,
        count: response.count,
      }
      
      if (this.searcherForm.value.name) {
        Object.assign(filters, { 'name.iLike': `%${this.searcherForm.value.name}%` })
      }
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['data'] = false
    }
  }

  editCompany(id?: string) {
    this.modalService
      .create({
        nzTitle: `${id ? 'Editar' : 'Adicionar'} Escola`,
        nzContent: CompanyEditorComponent,
        nzFooter: null,
        nzData: { id },
        nzMaskClosable: false,
      })
      .afterClose.subscribe(val => {
        if (val) {
          if (!id) {
            this.navigationService.navigate(['companies', val.id])
          }
        }
      })
  }
}
