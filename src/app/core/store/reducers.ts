// src/app/core/store/reducers.ts
import { environment } from 'src/environments/environment'
import * as fromRouter from '@ngrx/router-store'
import * as fromSettings from './settings/reducers'
import * as fromState from './state/reducers'
import * as fromRoutes from './routes/reducers'
import { IStateStore } from './state/actions'
import { ISettingsStore } from './settings/actions'

import { ActionReducer, ActionReducerMap, createFeatureSelector, createSelector, MetaReducer } from '@ngrx/store'
import { Logger } from 'src/app/shared/utils/logger'

export const reducers: ActionReducerMap<any> = {
  router: fromRouter.routerReducer,
  settings: fromSettings.reducer,
  state: fromState.reducer,
  routes: fromRoutes.reducer,
}

export function logger(reducer: ActionReducer<any>): ActionReducer<any> {
  return (state: any, action: any): any => {
    const result = reducer(state, action)
    console.groupCollapsed(action.type)
    Logger.log('prev state', state)
    Logger.log('action', action)
    Logger.log('next state', result)
    console.groupEnd()
    return result
  }
}

export const metaReducers: MetaReducer<any>[] = !environment.production ? [logger] : []

export const getRoutesState = createFeatureSelector<any>('routes')
export const getSettingsState = createFeatureSelector<ISettingsStore>('settings')
export const getStateState = createFeatureSelector<IStateStore>('state')

export const getRoutes = createSelector(getRoutesState, fromRoutes.getRoutes)
export const getSettings = createSelector(getSettingsState, fromSettings.getSettings)
export const getState = createSelector(getStateState, fromState.getState)
