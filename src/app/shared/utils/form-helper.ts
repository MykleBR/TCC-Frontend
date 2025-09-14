import { AbstractControl, FormControl, FormGroup } from '@angular/forms'

export class FormHelper {
  static markAllAsDirty(form: AbstractControl) {
    if (form instanceof FormControl) {
      form.markAsDirty()
      form.markAsTouched()
    } else if (form instanceof FormGroup) {
      for (const key in form.controls) this.markAllAsDirty(form.controls[key])
    }
    form.updateValueAndValidity()
  }
}
