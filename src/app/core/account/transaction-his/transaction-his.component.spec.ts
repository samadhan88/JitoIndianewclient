import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionHisComponent } from './transaction-his.component';

describe('TransactionHisComponent', () => {
  let component: TransactionHisComponent;
  let fixture: ComponentFixture<TransactionHisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TransactionHisComponent]
    });
    fixture = TestBed.createComponent(TransactionHisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
