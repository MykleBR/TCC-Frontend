// src/app/content/company/modules/admin/modules/access/pages/users/users.component.ts
import { Component, Input } from '@angular/core'
import { FormControl } from '@angular/forms'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { UserEditorComponent } from '../../components/user-editor/user-editor.component'
import { NzModalService } from 'ng-zorro-antd/modal'
import { debounceTime } from 'rxjs'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { PermissionCompany } from 'src/app/shared/interfaces/auth'
import TablePaginator from 'src/app/shared/extends/table-paginator'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { UserService } from 'src/app/core/services/auth'

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.less'],
})
export class UsersComponent extends TablePaginator<any> {
  @Input() id_company: string
  searcherForm: FormControl

  loading: { [key: string]: boolean } = {}
  ePermissionCompany = PermissionCompany

  constructor(
    private notificationService: NzNotificationService,
    private userService: UserService,
    public errorService: ErrorService,
    private modalService: NzModalService
  ) {
    super()

    this.searcherForm = new FormControl(null)

    this.searcherForm.valueChanges.pipe(debounceTime(400)).subscribe(val => {
      this.pageIdx = 1
      this.loadData()
    })

    this.loadData()
  }

  async loadData(filter = {}) {
    try {
      this.loading['users'] = true
      Object.assign(filter, {
        limit: this.pageSize,
        offset: (this.pageIdx - 1) * this.pageSize,
        include: `groups,companies`,
      })

      if (this.searcherForm.value)
        Object.assign(filter, { orValue: `%${this.searcherForm.value}%`, orKeys: `email.iLike,cpf.iLike` })

      this.data = await this.userService.list(filter)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['users'] = false
    }
  }

  editUser(id?: string) {
    this.modalService
      .create({
        nzTitle: id ? `Editar Usuário` : `Criar Usuário`,
        nzContent: UserEditorComponent,
        nzMaskClosable: false,
        nzFooter: null,
        // nzData: { id, ...(EnvVars.isAdminMode() ? { id_company: this.id_company } : {}) },
        nzData: { id, id_company: this.id_company },
      })
      .afterClose.subscribe(data => (data ? this.loadData() : null))
  }

  removeUser(id: string) {
    this.modalService.confirm({
      nzTitle: 'Deseja deletar esse usuário?',
      nzContent: 'Essa ação removerá o registro permanentemente',
      nzOnOk: async () => {
        try {
          this.loading[`delete_user_${id}`] = true
          // await this.userService.removeFromCompany(id, {})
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

  async resendInvite(id: any) {
    try {
      this.loading[`resend_${id}`] = true
      // await this.userService.resendEmail(id)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading[`resend_${id}`] = false
    }
  }
}
