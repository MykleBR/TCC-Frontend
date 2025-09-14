// src/app/core/services/utils/permission-manager.service.ts
import { Injectable } from '@angular/core'
import { UserService } from '../auth'
import { BehaviorSubject, firstValueFrom, Observable } from 'rxjs'
import { PermissionsBin } from 'src/app/shared/interfaces'

@Injectable({
  providedIn: 'root',
})
export class PermissionManagerService {
  permissions = new BehaviorSubject<{ [key: string]: boolean }>(null)

  loadedKeys: { [key: string]: boolean } = {}

  constructor(
    private userService: UserService
  ) {}

  async hasPermissions(
    permissions: Array<{ key: string; permission: number }>,
    type: 'default' = 'default'
  ): Promise<boolean> {
    let permission_list

    switch (type) {
      default:
        if (!this.permissions.value) {
          await this.reloadPermissions()
        }
        permission_list = this.permissions.value
        break
    }

    if (!permission_list) {
      return false
    }
    
    const result = permissions
      .map(perm => permission_list[`${perm.key}.${PermissionsBin[perm.permission]}`] ?? false)
      .reduce((acc, value) => acc && value, true)

    return result
  }

  private prepare(permissions) {
    const loaded = {}

    for (const key in permissions) {
      this.loadedKeys[key] = true
      for (const op in PermissionsBin) {
        if (/^[0-9]+$/g.test(PermissionsBin[op])) {
          loaded[`${key}.${op}`] = ((permissions[key] ?? 0) & parseInt(PermissionsBin[op])) > 0
        }
      }
    }

    return loaded
  }

  watchPermissions(): Observable<{ [key: string]: boolean }> {
    return this.permissions
  }

  async reloadPermissions() {
    const permissions = await this.userService.listPermissions()
    this.permissions.next(this.prepare(permissions))
  }

}
