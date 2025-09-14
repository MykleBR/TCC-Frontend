// src/app/core/store/state/actions.ts
import { Action } from '@ngrx/store'
import { ICompany } from 'src/app/shared/interfaces'
import { UserPerson } from 'src/app/shared/models/auth'


export const SET_STATE = '[States] Set State'
export const CHANGE_STATE = '[States] Change State'

export interface IStateStore {
  
  company?: ICompany
  user?: UserPerson
  isMobileMenuOpen: boolean
  isMobileView: boolean
}

export class SetStateAction implements Action {
  readonly type = SET_STATE
  constructor(public payload: Partial<IStateStore>) {}
}

export class ChangeStateAction implements Action {
  readonly type = CHANGE_STATE
  constructor(public payload: IStateStore) {}
}

export type Actions = SetStateAction | ChangeStateAction
