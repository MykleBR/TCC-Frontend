import { GroupPermission } from './group-permission'

export interface Group {
  id: string
  name: string
  permissions: GroupPermission[]
}
