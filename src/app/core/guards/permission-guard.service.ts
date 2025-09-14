// src/app/core/guards/permission-guard.service.ts
import { Injectable } from '@angular/core'
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { UserService } from '../services/auth/user.service'
import { NavigationService } from '../services/utils/navigation.service'
import { PermissionManagerService } from '../services/utils/permission-manager.service'

@Injectable({
  providedIn: 'root',
})
export class PermissionGuardService {
  constructor(
    private userService: UserService,
    private notificationService: NzNotificationService,
    private navigationService: NavigationService,
    private permissionManagerService: PermissionManagerService
  ) {}

  async hasPermissions(
    permissions: Array<{ key: string; permission: number }>,
    type: 'default' = 'default'
  ) {
    const allowed = await this.permissionManagerService.hasPermissions(permissions, type)
    if (!allowed) {
      this.navigationService.navigate(['/'])
    }
    return allowed
  }

  async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> {
    const permissions = this.getPermissions(route)

    if (permissions.length == 0) return true

    const _permissions = await this.userService.listPermissions({ key: permissions.map(p => p.key).join(`,`) })

    let result = false

    for (const permission of permissions) {
      const perm = _permissions[permission.key] || 0

      result = (perm & permission.permission) > 0

      if (!result) break
    }

    if (!result) this.notificationService.warning(`Oops`, `Não tem permissão para realizar essa operação`)

    return result
  }

  getPermissions(route: ActivatedRouteSnapshot) {
    const permissions = []
    let _route = route.root

    while (_route != null) {
      if (_route.data.permissions) {
        for (const _perm of _route.data.permissions) {
          const perm = permissions.find(p => p.key == _perm.key)

          if (!perm) permissions.push(Object.assign({}, _perm))
          else perm.permission = perm.permission | _perm.permission
        }
      }

      if (_route.children.length > 0) {
        _route = _route.children[0]
      } else {
        // Folha
        _route = null
      }
    }

    return permissions
  }
}
