import { Component, OnInit } from '@angular/core'
import {
  AbstractControl,
  ControlValueAccessor,
  FormControl,
  FormGroup,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
  Validators,
} from '@angular/forms'
import { debounceTime } from 'rxjs'
import { ErrorService } from 'src/app/core/services/utils/error.service'
import { CustomValidators } from 'src/app/shared/utils/custom-validators'
import { FormHelper } from 'src/app/shared/utils/form-helper'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { LoginType } from 'src/app/shared/interfaces/auth'

@Component({
  selector: 'app-details-form',
  templateUrl: './details-form.component.html',
  styleUrls: ['./details-form.component.less'],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: DetailsFormComponent, multi: true },
    { provide: NG_VALIDATORS, useExisting: DetailsFormComponent, multi: true },
  ],
})
export class DetailsFormComponent implements ControlValueAccessor, Validator, OnInit {
  formGroup: FormGroup

  mode = EnvVars.get<LoginType>('mode')

  onChange: (val?: any) => void
  onTouched: () => void

  loading: { [key: string]: boolean } = {}
  timeouts: { [key: string]: any } = {}

  constructor(
    public errorService: ErrorService,
  ) {
    this.formGroup = new FormGroup({
      id: new FormControl(null),
      cnpj: new FormControl(null, [Validators.required, CustomValidators.cnpj]),
      fantasy_name: new FormControl(null, [Validators.required]),
      social_reason: new FormControl(null, [Validators.required]),
      state_registration: new FormControl(null, [Validators.required]),
      phone: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required, Validators.email]),
    })
    this.formGroup.valueChanges.pipe(debounceTime(100)).subscribe(() => this.handleChange())
  }

  ngOnInit(): void {
    if (this.mode === LoginType.COMPANY) {
      ['cnpj', 'fantasy_name', 'social_reason', 'state_registration'].forEach(field => {
        this.formGroup.controls[field].disable()
      })
    }
  }

  validate(control: AbstractControl): ValidationErrors {
    if (control.touched && !this.formGroup.dirty) {
      FormHelper.markAllAsDirty(this.formGroup)
    }
    return this.formGroup.valid ? null : { invalid: true }
  }

  writeValue(company: any): void {
    this.formGroup.patchValue(company || {}, { emitEvent: false })
  }

  registerOnChange(fn: any): void {
    this.onChange = fn
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn
  }

  setDisabledState(isDisabled: boolean): void {
    if (isDisabled) {
      this.formGroup.disable()
    } else {
      this.formGroup.enable()
    }
  }

  reset() {
    this.formGroup.reset()
  }

  handleChange() {
    const value = this.formGroup.value ?? {}
    if (this.formGroup.touched) {
      this.onTouched && this.onTouched()
    }
    this.onChange && this.onChange(value)
  }  
}
