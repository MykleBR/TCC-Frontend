// src/app/shared/shared.module.ts
import { NgModule } from '@angular/core'
import { CommonModule, CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { CounterDirective } from 'src/app/shared/diretives'


const DIRECTIVES = [CounterDirective]

@NgModule({
  declarations: [...DIRECTIVES],
  imports: [CommonModule, FormsModule],
  exports: [...DIRECTIVES, DecimalPipe, DatePipe, CurrencyPipe],
  providers: [DecimalPipe, DatePipe, CurrencyPipe],
})
export class SharedModule {}
