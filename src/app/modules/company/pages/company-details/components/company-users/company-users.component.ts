// src/app/modules/company/pages/company-details/components/company-users/company-users.component.ts
import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core'
import { FormControl, FormGroup } from '@angular/forms'
import { IInvite, UserCompanyStatus } from 'src/app/shared/interfaces/auth'
import { UserPerson } from 'src/app/shared/models/auth'
import { NzModalService } from 'ng-zorro-antd/modal'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { debounceTime } from 'rxjs'
import { UserEditorComponent } from 'src/app/content/company/modules/administrative/modules/access/components/user-editor/user-editor.component'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import TablePaginator from 'src/app/shared/extends/table-paginator'
import { UserService } from 'src/app/core/services/auth'
import { InviteService } from 'src/app/core/services/auth/invite.service'

@Component({
  selector: 'app-company-users',
  templateUrl: './company-users.component.html',
  styleUrls: ['./company-users.component.less'],
})
export class CompanyUsersComponent extends TablePaginator<IInvite> implements OnChanges, OnDestroy {
  @Input() id_company: string
  filterForm: FormGroup

  eUserCompanyStatus = UserCompanyStatus

  userStatus = []
  loading: { [key: string]: boolean } = {}

  constructor(
    private notificationService: NzNotificationService,
    private userService: UserService,
    private inviteService: InviteService,
    public errorService: ErrorService,
    private modalService: NzModalService
  ) {
    super()
    this.filterForm = new FormGroup({ search: new FormControl(null) })
    this.filterForm.valueChanges.pipe(debounceTime(400)).subscribe(val => this.loadData())
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.id_company.currentValue != changes.id_company.previousValue) {
      this.loadData()
    }
  }

  async loadData() {
    if (!this.id_company) {
      return
    }
    try {
      this.loading['data'] = true

      const filter = { id_company: this.id_company },
        { search } = this.filterForm.value

      if (search) Object.assign(filter, { search })

      this.data = await this.inviteService.list(filter)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['data'] = false
    }
  }

  edit(id?: string) {
    this.modalService
      .create({
        nzTitle: id ? `Editar Usuário` : `Criar Usuário`,
        nzContent: UserEditorComponent,
        nzFooter: null,
        nzData: { id, id_company: this.id_company },
      })
      .afterClose.subscribe(data => (data ? this.loadData() : null))
  }

  async resendInvite(id: any) {
    try {
      this.loading[`resend_${id}`] = true
      await this.inviteService.resendInvite(id)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading[`resend_${id}`] = false
    }
  }

  destroy(id: string) {
    this.modalService.confirm({
      nzTitle: 'Deseja deletar esse usuário?',
      nzContent: 'Essa ação removerá o registro permanentemente',
      nzOnOk: async () => {
        try {
          this.loading[`delete_user_${id}`] = true
          await this.inviteService.removeInvite(id, { id_company: this.id_company })
          this.notificationService.success(`Ok`, `Convite removido com sucesso`)
          this.loadData()
        } catch (err) {
          this.errorService.showErrorMessage(err)
        } finally {
          this.loading[`delete_user_${id}`] = false
        }
      },
    })
  }
}
