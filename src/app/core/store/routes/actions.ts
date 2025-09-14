// src/app/core/store/routes/actions.ts
import { Action } from '@ngrx/store'

export const SET_ROUTE = '[Routes] Set Route'

export class SetRouteAction implements Action {
  readonly type = SET_ROUTE
  constructor(public payload: object) {}
}

export type Actions = SetRouteAction
