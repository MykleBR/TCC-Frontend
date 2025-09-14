// src/app/modules/company/pages/company-details/components/details-tab/details-tab.component.ts
import { Component, Input, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { LoginType, ICompany, IUser  } from 'src/app/shared/interfaces/auth'
import { NzModalService } from 'ng-zorro-antd/modal'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { getSettings } from 'src/app/core/store/reducers'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { Observable, Subject } from 'rxjs'
import PermissionLoaderComponent from 'src/app/shared/extends/permission-loader'
import { CompanyService } from 'src/app/core/services/auth/company.service'
import { AddressService } from 'src/app/core/services/address/address.service'
import { UserService } from 'src/app/core/services/auth'
import { PersonService } from 'src/app/core/services/auth/person.service'
import { ActivatedRoute } from '@angular/router'
import { IAddress, IPerson } from 'src/app/shared/interfaces/core'

@Component({
  selector: 'app-details-tab',
  templateUrl: './details-tab.component.html',
  styleUrl: './details-tab.component.less',
})
export class DetailsTabComponent extends PermissionLoaderComponent implements OnInit {
  @Input() id_company
  mode = EnvVars.get<LoginType>('mode')
  company: ICompany
  address: IAddress
  user: IUser
  person: IPerson
  eLoginType = LoginType
  
  pendencies: any
  checked = false
  reprensentative: any
  loading: { [key: string]: boolean } = {}

  updatedAddress = new Subject<void>()
  watcher: Observable<void>

  constructor(
    private modalService: NzModalService,
    private companyService: CompanyService,
    private userService: UserService,
    private personService: PersonService,
    private addressService: AddressService,
    private store: Store<any>,
    private notificationService: NzNotificationService,
    public errorService: ErrorService,
    private route: ActivatedRoute
  ) {
    super()
  }

  ngOnInit() {
    if (this.mode === LoginType.ADMIN) {
      this.id_company = this.route.snapshot.paramMap.get('id_company')
    }

    if (this.mode === LoginType.COMPANY) {
      this.store.select(getSettings).subscribe(({ id_company }) => {
        this.id_company = id_company
      })
    }
  
    if (this.id_company) {
      this.updatedAddress.next()
      this.loadData()
    } else {
      this.subscriptions['company'] = this.companyService.current.subscribe(company => {
        if (!company || !company.id) return
  
        this.company = company
        this.id_company = company.id
        this.updatedAddress.next()
        this.loadData()
      })
    }
  }

  async loadData() {
    try {
      this.loading['data'] = true;
      this.company = await this.companyService.get(this.id_company);
  
      if (this.company?.responsible_id) {
        this.user = await this.userService.get(this.company.responsible_id);
      } else {
        this.user = null;
      }
  
      if (this.user?.person_id) {
        this.person = await this.personService.get(this.user.person_id);
      } else {
        this.person = null;
      }
  
      if (this.company?.address_id) {
        this.address = await this.addressService.get(this.company.address_id);
      } else {
        this.address = null;
      }
  
    } catch (err) {
      this.errorService.showErrorMessage(err);
    } finally {
      this.loading['data'] = false;
    }
  }
}
