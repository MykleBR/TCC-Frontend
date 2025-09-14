import { ComponentFixture, TestBed } from '@angular/core/testing'

import { PasswordRecoverModalComponent } from './password-recover-modal.component'

describe('PasswordRecoverModalComponent', () => {
  let component: PasswordRecoverModalComponent
  let fixture: ComponentFixture<PasswordRecoverModalComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordRecoverModalComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(PasswordRecoverModalComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
