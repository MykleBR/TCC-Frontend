import { ComponentFixture, TestBed } from '@angular/core/testing'

import { PointSelectorModalComponent } from './point-selector-modal.component'

describe('PointSelectorModalComponent', () => {
  let component: PointSelectorModalComponent
  let fixture: ComponentFixture<PointSelectorModalComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PointSelectorModalComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(PointSelectorModalComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
