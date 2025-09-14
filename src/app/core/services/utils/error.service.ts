import { formatNumber } from '@angular/common'
import { Injectable } from '@angular/core'
import { AbstractControl } from '@angular/forms'
import { NzNotificationService } from 'ng-zorro-antd/notification'
import { errors } from 'src/assets/messages/errors'

@Injectable({
  providedIn: 'root',
})
export class ErrorService {
  constructor(private notificationService: NzNotificationService) {}

  showErrorMessage(err) {
    err = err?.message || err?.messages || `Não foi possível realizar a operação!`

    if (!(err instanceof Array)) err = [err]

    for (const e of err) this.notificationService.warning('', this.getMessage(e))
  }

  getValidationMessage(control: AbstractControl) {
    const messages = []

    if (!control) return null

    for (const key in control.errors) {
      switch (key) {
        case `min`:
          messages.push(`Valor mínimo: ${formatNumber(control.errors[key].min, `pt-BR`, `1.0`)}`)
          break
        case `minlength`:
          messages.push(`Comprimento mínimo: ${formatNumber(control.errors[key].requiredLength, `pt-BR`, `1.0`)}`)
          break
        case `max`:
          messages.push(`Valor máximo: ${formatNumber(control.errors[key].max, `pt-BR`, `1.0`)}`)
          break
        case `maxlength`:
          messages.push(`Comprimento máximo: ${formatNumber(control.errors[key].requiredLength, `pt-BR`, `1.0`)}`)
          break
        case `exists`:
          messages.push(`Valor inválido: já cadastrado!`)
          break
        case `required`:
          messages.push(`Informe o valor`)
          break
        case `max_days`:
          messages.push(
            `Data máxima: ${new Date(Date.now() + control.errors[key] * 24 * 60 * 60 * 1000).toLocaleDateString()}`
          )
          break
        case `min_days`:
          messages.push(
            `Data mínima: ${new Date(Date.now() + control.errors[key] * 24 * 60 * 60 * 1000).toLocaleDateString()}`
          )
          break
        case `max_date`:
          messages.push(`Data mínima: ${control.errors[key].toLocaleDateString()}`)
          break
        case `min_date`:
          messages.push(`Data mínima: ${control.errors[key].toLocaleDateString()}`)
          break
        case `max_due_date`:
          messages.push(`Data máxima: dia 28.`)
          break
        case `file_missing`:
          messages.push(control.errors[key])
          break
        case 'mask':
          messages.push('Formato inválido')
          break
        default:
          messages.push(this.getMessage(`form.${key}`))
      }
    }

    return messages.join(`, `)
  }

  getMessage(key: string): string {
    if (!key) return errors.default

    const keys = key.split(`.`)
    let result = errors
    for (const _key of keys) {
      result = result[_key]
      if (!result) return key
    }

    return typeof result == 'string' ? (result as string) : errors.default
  }
}
