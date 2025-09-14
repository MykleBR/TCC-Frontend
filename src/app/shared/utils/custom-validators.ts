import { AbstractControl, ValidationErrors } from '@angular/forms'
import { PersonHelper } from './person-helper'

export class CustomValidators {

  static cpf(ctrl: AbstractControl): ValidationErrors | null {
    return PersonHelper.isCpfValid(ctrl.value ?? '') ? null : { invalid: true }
  }

  static cnpj(ctrl: AbstractControl): ValidationErrors | null {
    return PersonHelper.isCnpjValid(ctrl.value ?? '') ? null : { invalid: true }
  }

  static percentual(ctrl: AbstractControl): ValidationErrors | null {
    return ctrl.value >= 0 && ctrl.value <= 100 ? null : { invalid: true }
  }
}
