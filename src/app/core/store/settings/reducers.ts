// src/app/core/store/settings/reducers.ts
import store from 'store'
import { Actions, ISettingsStore, SET_STATE } from './actions'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { LoginType } from 'src/app/shared/interfaces/auth/login'

const STORED_SETTINGS = (reducer: string, storedSettings: Partial<ISettingsStore>) => {
  const settings = {}

  // Dados iniciais
  Object.keys(storedSettings).forEach(key => {
    const item = store.get(`app.${reducer}.${key}`)
    settings[key] = typeof item !== 'undefined' ? item : storedSettings[key]
  })

  // Dados armazenados
  Object.keys(window.localStorage).forEach(key => {
    if (EnvVars.get<LoginType>('mode') != LoginType.COMPANY) {
      if (['id_main'].includes(key.substring(`app.${reducer}.`.length))) {
        return
      }
    }
    if (key.startsWith(`app.${reducer}.`))
      try {
        settings[key.substring(`app.${reducer}.`.length)] = JSON.parse(`${window.localStorage[key]}`)
      } catch (ex) {
        settings[key.substring(`app.${reducer}.`.length)] = window.localStorage[key]
      }
  })

  return settings as ISettingsStore
}

const initialSettings = {
  showAmount: true,
  lang: 'pt_BR',
}

export let initialState: ISettingsStore = {
  // default settings, if not exist in localStorage
  ...STORED_SETTINGS(`settings`, initialSettings),
}

export const realoadInitialState = () => {
  initialState = STORED_SETTINGS(`settings`, initialSettings)
}

export function reducer(state = initialState, action: Actions): ISettingsStore {
  switch (action.type) {
    case SET_STATE:
      {
        const keys = Object.keys(action.payload)
        for (const key of keys)
          if (action.payload[key] === null || action.payload[key] === undefined)
            window.localStorage.removeItem(`app.settings.${key}`)
          else window.localStorage.setItem(`app.settings.${key}`, JSON.stringify(action.payload[key]))
      }
      return { ...state, ...action.payload }
    default:
      return state
  }
}

export const getSettings = (state: ISettingsStore) => state
