import { PermissionCompany } from 'src/app/shared/interfaces/auth'

export interface GroupPermission {
  id_group: string
  key_permission: PermissionCompany
  permission: number
}
