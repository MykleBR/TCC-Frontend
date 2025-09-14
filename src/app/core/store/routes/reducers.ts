// src/app/core/store/routes/reducers.ts
import store from 'store'
import * as actions from './actions'

const STORED_ROUTES = (reducer: string, storedRoutes: object) => {
  const routes = {}

  // Dados iniciais
  Object.keys(storedRoutes).forEach(key => {
    const item = store.get(`app.${reducer}.${key}`)
    routes[key] = typeof item !== 'undefined' ? item : storedRoutes[key]
  })

  // Dados armazenados
  Object.keys(window.localStorage).forEach(key => {
    if (key.startsWith(`app.${reducer}.`))
      try {
        routes[key.substring(`app.${reducer}.`.length)] = JSON.parse(`${window.localStorage[key]}`)
      } catch (ex) {
        routes[key.substring(`app.${reducer}.`.length)] = window.localStorage[key]
      }
  })

  return routes
}

export const initialState: object = {
  // default routes, if not exist in localStorage
  ...STORED_ROUTES(`routes`, {}),
}

export function reducer(state = initialState, action: actions.Actions): object {
  switch (action.type) {
    case actions.SET_ROUTE:
      for (const key of Object.keys(action.payload))
        if (action.payload[key] === null || action.payload[key] === undefined)
          window.localStorage.removeItem(`app.routes.${key}`)
        else window.localStorage.setItem(`app.routes.${key}`, JSON.stringify(action.payload[key]))
      return { ...state, ...action.payload }
    default:
      return state
  }
}

export const getRoutes = (state: any) => state
