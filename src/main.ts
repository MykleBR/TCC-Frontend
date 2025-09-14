// src/main.ts
import { enableProdMode } from '@angular/core'
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic'
import { AppModule } from './app/app.module'
import { environment } from './environments/environment'
import { getSubdomain } from 'tldts'
import { realoadInitialState } from './app/core/store/settings/reducers'
import { Logger } from './app/shared/utils/logger'

const test_prefix = 'test-'

if (environment.production) {
  let subdomain = getSubdomain(window.location.href)

  if (subdomain.startsWith(test_prefix)) {
    let mode = subdomain.replace(test_prefix, '')

    if (!mode) {
      mode = localStorage.getItem('test_mode') ?? 'app'
    }
    subdomain = mode as string
    localStorage.setItem('test_mode', subdomain)
  }

  switch (subdomain) {
    case 'app':
      environment.mode = 'company'
      break
    case 'admin':
      environment.mode = 'admin'
      break
    default:
      environment.mode = 'company'
      break
  }

  Logger.log(`mode: ${subdomain} -> ${environment.mode}`)
  enableProdMode()
}

realoadInitialState()
platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch(err => Logger.error(err))
