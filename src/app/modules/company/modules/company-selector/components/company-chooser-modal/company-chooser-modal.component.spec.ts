import { ComponentFixture, TestBed } from '@angular/core/testing'

import { CompanyChooserModalComponent } from './company-chooser-modal.component'

describe('CompanyChooserModalComponent', () => {
  let component: CompanyChooserModalComponent
  let fixture: ComponentFixture<CompanyChooserModalComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyChooserModalComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(CompanyChooserModalComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
