import { List } from '../models/list'
import PermissionLoaderComponent from './permission-loader'

export default abstract class TablePaginator<T> extends PermissionLoaderComponent {
  pageSize = 20
  pageIdx = 1

  data: List<T>

  constructor(private __type: 'default' | 'project' = 'default') {
    super(__type)
  }

  abstract loadData(filters?: any): void
  edit?(id?: string): void
  destroy?(id?: string): void
  view?(id?: string): void
}
