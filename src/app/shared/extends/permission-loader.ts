import { Directive, inject, OnDestroy } from '@angular/core'
import { Subscription } from 'rxjs'

@Directive()
export default abstract class PermissionLoaderComponent implements OnDestroy {
  permissions: { [key: string]: boolean } = {}
  loading: { [key: string]: boolean } = {}
  subscriptions: { [key: string]: Subscription } = {}

  constructor(private _type: 'project' | 'default' = 'default') {
    // this.permissionManager = inject(PermissionManagerService)
    // this.subscriptions['permission_manager'] = (
    //   this._type == 'default'
    //     ? this.permissionManager.watchPermissions()
    //     : this.permissionManager.watchProjectPermissions()
    // ).subscribe(permissions => {
    //   this.permissions = permissions ?? {}
    //   this.permissionsLoaded && this.permissionsLoaded()
    // })
  }

  ngOnDestroy(): void {
    for (const key in this.subscriptions) {
      this.subscriptions[key].unsubscribe()
    }
  }

  async reloadPermissions(id?: string) {
    if (this._type == 'project') {
      if (id) {
        
      } else {
        throw new Error('id not found')
      }
    } else {
      // await this.permissionManager.reloadPermissions()
    }
  }

  protected permissionsLoaded?()
}
