import { LoginType } from 'src/app/shared/interfaces/auth/login'
import { environment } from 'src/environments/environment'

export class EnvVars {
  static get<T>(key: keyof typeof environment) {
    return environment[key] as T
  }

  static isAdminMode() {
    return environment.mode == LoginType.ADMIN
  }

  static isCompanyMode() {
    return environment.mode == LoginType.COMPANY
  }

}
