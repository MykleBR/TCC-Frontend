// src/app/core/store/state/reducers.ts
import store from 'store'
import { Actions, CHANGE_STATE, IStateStore, SET_STATE } from './actions'

const STORED_STATE = (reducer: string, storedState: IStateStore) => {
  const state = {}

  // Dados iniciais
  Object.keys(storedState).forEach(key => {
    const item = store.get(`app.${reducer}.${key}`)
    state[key] = typeof item !== 'undefined' ? item : storedState[key]
  })

  return state as IStateStore
}

export const initialState: IStateStore = {
  // default state, if not exist in localStorage
  ...STORED_STATE('state', {
    company: null,
    isMobileMenuOpen: false,
    isMobileView: false,
  }),
}

export function reducer(state = initialState, action: Actions): IStateStore {
  switch (action.type) {
    case SET_STATE:
      return { ...state, ...action.payload }
    case CHANGE_STATE:
      return { ...action.payload }
    default:
      return state
  }
}

export const getState = (state: IStateStore) => state
