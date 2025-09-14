import { ComponentFixture, TestBed } from '@angular/core/testing'

import { CompanySelectorButtonComponent } from './company-selector-button.component'

describe('CompanySelectorButtonComponent', () => {
  let component: CompanySelectorButtonComponent
  let fixture: ComponentFixture<CompanySelectorButtonComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanySelectorButtonComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(CompanySelectorButtonComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
