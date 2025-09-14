// src/app/content/company/modules/admin/modules/access/pages/groups/groups.component.ts
import { Component } from '@angular/core'
import { FormControl } from '@angular/forms'
import { NzModalService } from 'ng-zorro-antd/modal'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { debounceTime } from 'rxjs'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { GroupEditorComponent } from '../../components/group-editor/group-editor.component'
import { IGroup } from 'src/app/shared/interfaces/auth'
import TablePaginator from 'src/app/shared/extends/table-paginator'
import { GroupService } from 'src/app/core/services/auth'

@Component({
  selector: 'app-groups',
  templateUrl: './groups.component.html',
  styleUrls: ['./groups.component.less'],
})
export class GroupsComponent extends TablePaginator<any> {
  searcherForm: FormControl

  loading: { [key: string]: boolean } = {}

  constructor(
    private modalService: NzModalService,
    private groupService: GroupService,
    private notificationService: NzNotificationService,
    public errorService: ErrorService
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
      this.loading['groups'] = true
      Object.assign(filter, {
        limit: this.pageSize,
        offset: (this.pageIdx - 1) * this.pageSize,
      })
      if (this.searcherForm.value) Object.assign(filter, { 'name.iLike': `%${this.searcherForm.value}%` })
      this.data = await this.groupService.list(filter)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['groups'] = false
    }
  }

  editGroup(id?: string) {
    this.modalService
      .create({
        nzTitle: id ? `Editar Grupo` : `Criar Grupo`,
        nzContent: GroupEditorComponent,
        nzFooter: null,
        nzData: { id: id },
      })
      .afterClose.subscribe(data => (data ? this.loadData() : null))
  }

  removeGroup(id: string) {
    this.modalService.confirm({
      nzTitle: 'Deseja deletar esse grupo?',
      nzContent: 'Essa ação removerá o registro permanentemente',
      nzOnOk: async () => {
        try {
          this.loading[`delete_group_${id}`] = true
          await this.groupService.delete(id)
          this.notificationService.success(`Ok`, `Grupo removido com sucesso`)
          this.loadData()
        } catch (err) {
          this.errorService.showErrorMessage(err)
        } finally {
          this.loading[`delete_group_${id}`] = false
        }
      },
    })
  }
}
