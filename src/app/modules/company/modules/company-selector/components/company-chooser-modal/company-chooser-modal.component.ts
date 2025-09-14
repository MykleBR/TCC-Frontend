import { Component, Inject, OnInit } from '@angular/core'
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { List } from 'src/app/shared/models/list'
import { FormBuilder, FormGroup, Validators } from '@angular/forms'
import { UserService } from 'src/app/core/services/auth'
import { AuthService } from 'src/app/core/services/auth'
import { ICompany, IUserCompany } from 'src/app/shared/interfaces'
import { CompanyService } from 'src/app/core/services/auth/company.service'

@Component({
  selector: 'app-company-chooser-modal',
  templateUrl: './company-chooser-modal.component.html',
  styleUrls: ['./company-chooser-modal.component.less'],
})
export class CompanyChooserModalComponent implements OnInit {
  companies: List<ICompany & { company?: ICompany }>
  loading: { [key: string]: boolean } = {}
  formGroup: FormGroup
  companiesLoaded = false

  constructor(
    private companyService: CompanyService,
    private userService: UserService,
    private modalRef: NzModalRef<CompanyChooserModalComponent>,
    public errorService: ErrorService,
    private fb: FormBuilder,
    private authService: AuthService,
    @Inject(NZ_MODAL_DATA) public data: { id_company: string }
  ) {
    this.formGroup = this.fb.group({
      id_company: [null, Validators.required],
    })
  }

  ngOnInit(): void {
    this.loadCompanies()
  }

  async loadCompanies() {
    try {
      this.loading['companies'] = true;
      
      const response = await this.companyService.list();
      
      this.companies = {
        rows: response.rows.map(us => us.company),
        count: response.count
      };
      
      if (this.companies.rows.length === 1) {
        this.formGroup.controls.id_company.setValue(this.companies.rows[0].id);
      } else if (this.data?.id_company) {
        const company = this.companies.rows.find(b => b.id == this.data.id_company);
        this.formGroup.controls.id_company.setValue(company?.id);
      }

    } catch (err) {
      this.errorService.showErrorMessage(err);
    } finally {
      this.loading['companies'] = false;
    }
  }



  async next() {
    try {
      this.loading['submiting'] = true
      const { id_company } = this.formGroup.value

      localStorage.setItem('app.settings.id_company', id_company)

      await this.authService.updateToken(this.formGroup.value)

      this.close({ id_company })
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['submiting'] = false
    }
  }
  close(...args) {
    this.modalRef.close(...args)
  }
}
