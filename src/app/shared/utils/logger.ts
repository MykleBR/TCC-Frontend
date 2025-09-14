import { environment } from 'src/environments/environment'

export class Logger {
  static log(...args) {
    if (!environment.production) {
      console.log(...args)
    }
  }

  static warn(...args) {
    if (!environment.production) {
      console.warn(...args)
    }
  }

  static error(...args) {
    if (!environment.production) {
      console.error(...args)
    }
  }

  static info(...args) {
    if (!environment.production) {
      console.info(...args)
    }
  }
}
