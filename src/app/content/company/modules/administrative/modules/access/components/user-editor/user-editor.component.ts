// src/app/content/company/modules/admin/modules/access/components/user-editor/user-editor.component.ts
import { Component, Inject, OnInit, QueryList } from '@angular/core'
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms'
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { IGroup, IUser, LoginType, UserCompanyStatus } from 'src/app/shared/interfaces/auth'
import { UserPerson } from 'src/app/shared/models/auth'
import { List } from 'src/app/shared/models/list'
import { FormHelper } from 'src/app/shared/utils/form-helper'
import { NavigationService } from 'src/app/core/services/utils/navigation.service'
import { CustomValidators } from 'src/app/shared/utils/custom-validators'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { GroupService, UserService } from 'src/app/core/services/auth'
import { PersonService } from 'src/app/core/services/auth/person.service'
import { IPerson, PersonType } from 'src/app/shared/interfaces'
import { InviteService } from 'src/app/core/services/auth/invite.service'


@Component({
  selector: 'app-user-editor',
  templateUrl: './user-editor.component.html',
  styleUrls: ['./user-editor.component.less'],
})
export class UserEditorComponent implements OnInit {
  mode = EnvVars.get<LoginType>('mode')
  userForm: FormGroup

  tabIndex: number
  location: string
  controls: Array<FormGroup | FormControl> = []

  groups: List<IGroup>
  users: List<IUser>
  eUserCompanyStatus = UserCompanyStatus

  timeouts: any = {}
  loading: { [key: string]: boolean } = {}
  user: UserPerson
  person: IPerson

  person_types = [
    { key: PersonType.ADMIN, value: 'Administrador' },
    { key: PersonType.EMPLOYEE, value: 'Funcionario' },
    { key: PersonType.STUDENT, value: 'Aluno' },
    { key: PersonType.PARENT, value: 'Responsavel' },
  ]

  constructor(
    private fb: FormBuilder,
    private notificationService: NzNotificationService,
    private groupService: GroupService,
    private userService: UserService,
    private inviteService: InviteService,
    private personService: PersonService,
    private navigationService: NavigationService,
    private modalRef: NzModalRef<UserEditorComponent>,
    @Inject(NZ_MODAL_DATA) protected data: { id?: string; id_company: string; email: string; cpf: string },
    public errorService: ErrorService
  ) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      name: [null, Validators.required],
      email: [null, [Validators.required, Validators.email]],
      person_type: [null, [Validators.required]],
      groups: [[], null],
      is_owner: [null, null],
    })
    this.location = this.location || window.location.pathname
    this.controls.push(this.userForm)
    this.goTo(0)
    
    if (this.data?.id) {
      this.loadUser()
    }
  }

  async loadUser() {
    try {
      this.loading['data'] = true

      this.user = await this.userService.get(this.data.id)
      this.person = await this.personService.get(this.user.person_id)
      const userGroups = await this.groupService.list({id_company: this.data.id_company, id_user: this.user.id })

      this.userForm.patchValue({
        name: this.person.name,
        email: this.user.email,
        person_type: this.person.person_type,
        groups: userGroups.rows, // ✅ agora vai aparecer selecionado
      })
  
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['data'] = false
    }
  }

  searchGroups(event) {
    if (this.timeouts[`groups`]) clearTimeout(this.timeouts[`groups`])

    this.loading[`groups_search`] = true

    this.timeouts[`groups`] = setTimeout(async () => {
      const filter = {}

      if (event) {
        filter[`name.iLike`] = `%${event}%`
      }

      if (this.data.id_company) {
        filter['id_company'] = this.data.id_company
      }

      this.groups = await this.groupService.list(filter)
      this.loading[`groups_search`] = false
    }, 400)
  }

  close(val?) {
    this.modalRef.close(val)
  }

  isValid(idx: number) {
    return this.controls.filter((_, i) => i <= idx).reduce((acc, val) => acc && val?.valid, true)
  }

  next() {
    if (this.isValid(this.tabIndex)) return this.goTo(this.tabIndex + 1)

    let form

    switch (this.tabIndex) {
      case 0:
        form = this.userForm
        break
    }

    if (form) FormHelper.markAllAsDirty(form)
  }

  getTabIdx(allTabs: QueryList<any>, tab: any) {
    return allTabs.toArray().indexOf(tab)
  }

  goTo(idx: number) {
    this.tabIndex = idx
    this.navigationService.addQueryParams({ tabmodal: this.tabIndex })
  }

  async save() {
    if (!this.userForm.valid) {
      this.notificationService.warning('Oops', 'Complete os dados para continuar')
      return
    }
    this.loading['save'] = true
    try {
      let formData = { ...this.userForm.value }

      const data = {
        ...formData,
        ...(EnvVars.isAdminMode() ? { id_company: this.data.id_company } : {}),
        groups: formData.groups?.map(group => group.id),
      }

      const user = await this.inviteService.invite(data)

      this.notificationService.success('Ok', 'Gravado com sucesso')
      this.modalRef.close(user)
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['save'] = false
    }
  }

  cmpId = (a, b) => a?.id == b?.id
}
