import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditStackComponent } from './edit-stack.component';

describe('EditStackComponent', () => {
  let component: EditStackComponent;
  let fixture: ComponentFixture<EditStackComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditStackComponent]
    });
    fixture = TestBed.createComponent(EditStackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
