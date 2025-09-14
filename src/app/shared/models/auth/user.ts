import { IUser, IGroup } from 'src/app/shared/interfaces/auth'
import { IPerson } from '../../interfaces/core'

export interface UserPerson extends IUser, Omit<IPerson, 'status' | 'email'> {
  groups: Array<IGroup>
}

export enum UserCompanyStatus {
  PENDING = 'PD',
  ACCEPTED = 'AC',
  BLOCKED = 'BK',
}
