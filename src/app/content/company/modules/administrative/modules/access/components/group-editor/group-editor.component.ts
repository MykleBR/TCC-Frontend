import { Component, Inject, OnInit, QueryList } from '@angular/core'
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms'
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { PermissionService, UserService } from 'src/app/core/services/auth'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { GroupService } from 'src/app/core/services/auth/group.service'
import { NavigationService } from 'src/app/core/services/utils/navigation.service'
import { FormHelper } from 'src/app/shared/utils/form-helper'
import { Logger } from 'src/app/shared/utils/logger'
import { Store } from '@ngrx/store'
import { getSettings } from 'src/app/core/store/reducers'
import { UserPerson } from 'src/app/shared/models/auth'
import { List } from 'src/app/shared/models/list'
import { IPermission, PermissionType, PermissionsBin, IGroup } from 'src/app/shared/interfaces'

@Component({
  selector: 'app-group-editor',
  templateUrl: './group-editor.component.html',
  styleUrls: ['./group-editor.component.less'],
})
export class GroupEditorComponent implements OnInit {
  groupForm: FormGroup
  moduleForm: FormGroup

  groupedPermissions: Array<{
    id: string
    key: string
    type: string
    name: string
    permissions: { [key: string]: Array<IPermission> }
  }>
  permissions: Array<IPermission>
  permission_types = []
  valPermission: any = {}

  tabIndex: number
  location: string
  controls: Array<FormGroup | FormControl> = []

  timeouts: any = {}
  loading: { [key: string]: boolean } = {}

  ePermissionType = PermissionType
  ePermissionBin = PermissionsBin
  id_company: string

  isMain = false

  constructor(
    private groupService: GroupService,
    private navigationService: NavigationService,
    private notificationService: NzNotificationService,
    private modalRef: NzModalRef<GroupEditorComponent>,
    private permissionService: PermissionService,
    private userService: UserService,
    private fb: FormBuilder,
    public errorService: ErrorService,
    private store: Store,
    @Inject(NZ_MODAL_DATA) private data: { id?: string }
  ) {
    this.store.select(getSettings).subscribe(settings => {
      this.id_company = settings.id_company
    })
  }

  ngOnInit(): void {
    this.groupForm = this.fb.group({
      id: [undefined, null],
      name: [null, Validators.required],
      id_user: [null, null],
    })
    this.moduleForm = new FormGroup({})
    this.location = this.location || window.location.pathname
    this.controls.push(this.groupForm)
    this.goTo(0)
    this.loadGroup()
  }

  async loadGroup() {
    try {
      this.loading['data'] = true
      await this.loadPermissions()
      if (this.data?.id) {
        const _group: IGroup = await this.groupService.get(this.data.id, { include: `permissions` })
        this.isMain = _group.main ?? false
        this.groupForm.setValue({
          id: _group.id,
          name: _group.name,
          id_user: _group.id_user,
        })

        if (this.isMain) {
          for (const perm in this.valPermission) {
            for (const key in this.valPermission[perm]) {
              this.valPermission[perm][key] = true
            }
          }
        } else {
          for (const perm of _group.permissions) {
            this.valPermission[perm.id_permission] = this.valPermission[perm.id_permission] || {}
            const _perm = this.permissions.find(per => per.id == perm.id_permission)

            if (_perm) {
              switch (_perm.type) {
                case PermissionType.REPORT:
                  this.valPermission[_perm.id][PermissionsBin.rep_VIEW] =
                    (perm.permission_level & PermissionsBin.rep_VIEW) > 0
                  this.valPermission[_perm.id][PermissionsBin.rep_PRINT] =
                    (perm.permission_level & PermissionsBin.rep_PRINT) > 0
                  break
                case PermissionType.SCREEN:
                  this.valPermission[_perm.id][PermissionsBin.scr_CREATE] =
                    (perm.permission_level & PermissionsBin.scr_CREATE) > 0
                  this.valPermission[_perm.id][PermissionsBin.scr_READ] =
                    (perm.permission_level & PermissionsBin.scr_READ) > 0
                  this.valPermission[_perm.id][PermissionsBin.scr_UPDATE] =
                    (perm.permission_level & PermissionsBin.scr_UPDATE) > 0
                  this.valPermission[_perm.id][PermissionsBin.scr_DELETE] =
                    (perm.permission_level & PermissionsBin.scr_DELETE) > 0
                  break
                case PermissionType.OPERATION:
                  this.valPermission[_perm.id][PermissionsBin.opr_EXECUTE] =
                    (perm.permission_level & PermissionsBin.opr_EXECUTE) > 0
                  break
                case PermissionType.GROUP:
                  this.valPermission[_perm.id][PermissionsBin.grp_ACCESS] =
                    (perm.permission_level & PermissionsBin.grp_ACCESS) > 0
                  break
              }
            } else {
              Logger.log(`Permissão não encontrada: `, perm)
            }
          }
        }
      }
    } catch (err) {
      this.errorService.showErrorMessage(err)
    } finally {
      this.loading['data'] = false
    }
  }

  async loadPermissions() {
    const permissions = await this.permissionService.list({
      limit: 10000,
    })
    const form = {}
    this.permissions = permissions.rows

    this.permissions.forEach(curr => {
      form[curr.id] = [null, null]

      if (!this.valPermission[curr.id]) {
        this.valPermission[curr.id] = this.valPermission[curr.id] || {}

        switch (`${curr.type}`) {
          case PermissionType.REPORT:
            this.valPermission[curr.id][PermissionsBin.rep_VIEW] = false
            this.valPermission[curr.id][PermissionsBin.rep_PRINT] = false
            break
          case PermissionType.SCREEN:
            this.valPermission[curr.id][PermissionsBin.scr_CREATE] = false
            this.valPermission[curr.id][PermissionsBin.scr_READ] = false
            this.valPermission[curr.id][PermissionsBin.scr_UPDATE] = false
            this.valPermission[curr.id][PermissionsBin.scr_DELETE] = false
            break
          case PermissionType.OPERATION:
            this.valPermission[curr.id][PermissionsBin.opr_EXECUTE] = false
            break
          case PermissionType.GROUP:
            this.valPermission[curr.id][PermissionsBin.grp_ACCESS] = false
            break
          default:
            Logger.log(`Default: `, curr)
            break
        }
      }
    }, {})

    this.groupedPermissions = []

    // Dentro do método loadPermissions()

  const permissionGroups = this.permissions
    .filter(perm => perm.type === PermissionType.GROUP)
    .map(perm => ({
      id: perm.id,
      key: perm.key,
      type: 'group',
      name: perm.key, // ← Exemplo simples, ajuste conforme necessário
      permissions: this.permissions.filter(p => p.type !== PermissionType.GROUP && p.key.startsWith(perm.key)),
    }))

    const defaultGroup = {
    id: 'default', // ← Corrigido
    key: 'default',
    type: 'default',
    name: 'Padrão', // ← Corrigido
    permissions: this.permissions.filter(
      perm =>
        perm.type !== PermissionType.GROUP &&
        !permissionGroups.some(pg => pg.permissions.some(p => p.id === perm.id))
    ),
    }

    // Agrupa permissões por tipo e aplica nome corretamente
    this.groupedPermissions = [defaultGroup, ...permissionGroups]
    .map(group => {
      const grouped = group.permissions.reduce((acc, perm) => {
        if (!acc[perm.type]) acc[perm.type] = []
        acc[perm.type].push(perm)
        return acc
      }, {} as { [key: string]: IPermission[] })

      return { ...group, permissions: grouped }
    })
    .filter(group => Object.keys(group.permissions).length > 0)
  }

  close() {
    this.modalRef.close()
  }

  isValid(idx: number) {
    return this.controls.filter((_, i) => i <= idx).reduce((acc, val) => acc && val?.valid, true)
  }

  next() {
    if (this.isValid(this.tabIndex)) return this.goTo(this.tabIndex + 1)

    let form

    switch (this.tabIndex) {
      case 0:
        form = this.groupForm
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
    if (!this.groupForm.valid) {
      return this.notificationService.warning(`Oops`, `Complete os dados para prosseguir`)
    }
  
    try {
      this.loading[`save`] = true
  
      const register = { ...this.groupForm.value }
      const permissions: Array<{ id_permission: string; permission: number }> = []
  
      for (const group of this.groupedPermissions || []) {
        const groupId = group.id
        const groupEnabled = this.valPermission[groupId]?.[PermissionsBin.grp_ACCESS]
  
        if (groupId && groupId !== 'default' && !groupEnabled) {
          continue
        }
  
        // Se for um grupo real, adiciona permissão de grupo
        if (groupId && groupId !== 'default') {
          permissions.push({
            id_permission: groupId,
            permission: PermissionsBin.grp_ACCESS,
          })
        }
  
        // Itera por tipo: SCREEN, REPORT, etc
        for (const type of Object.keys(group.permissions || {})) {
          for (const perm of group.permissions[type]) {
            let permissionValue = 0
            const values = this.valPermission[perm.id]
  
            if (values) {
              for (const mask in values) {
                permissionValue += values[mask] ? parseInt(mask) : 0
              }
            }
  
            if (permissionValue > 0) {
              permissions.push({
                id_permission: perm.id,
                permission: permissionValue,
              })
            }
          }
        }
      }
  
      register.permissions = permissions
      const result = await this.groupService.save(register)
  
      this.notificationService.success(`Ok`, `Grupo criado com sucesso`)
      this.modalRef.close(result)
    } catch (err) {
      console.error(`Erro ao salvar grupo:`, err)
      this.notificationService.warning(`Oops`, `Não foi possível salvar o registro`)
    } finally {
      this.loading[`save`] = false
    }
  }
  

  toggleModule(value, key: string) {
    this.moduleForm.controls[key].setValue(value)
  }

  getPermissionTypeName(type: PermissionType | string): string {
    switch (type) {
      case PermissionType.GROUP: return 'Grupo'
      case PermissionType.SCREEN: return 'Tela'
      case PermissionType.REPORT: return 'Relatório'
      case PermissionType.OPERATION: return 'Operação'
      default: return 'Desconhecido'
    }
  }
}
