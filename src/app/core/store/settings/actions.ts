// src/app/core/store/settings/actions.ts
import { Action } from '@ngrx/store'
import { UserRole } from 'src/app/shared/interfaces/'

export const SET_STATE = '[Settings] Set Setting'
export const CHANGE_SETTING = '[Settings] Change Setting'

export interface ISettingsStore {
  lang: string
  role?: UserRole
  id_company?: string
  token?: string
  token_expiration?: number
  refresh_token?: string
  showAmount: boolean
}

export class SetSettingAction implements Action {
  readonly type = SET_STATE
  constructor(public payload: Partial<ISettingsStore>) {}
}

export class ChangeSettingAction implements Action {
  readonly type = CHANGE_SETTING
  constructor(public payload: ISettingsStore) {}
}

export type Actions = SetSettingAction | ChangeSettingAction
