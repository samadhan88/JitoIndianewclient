import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BetsHistoryComponent } from './bets-history.component';

describe('BetsHistoryComponent', () => {
  let component: BetsHistoryComponent;
  let fixture: ComponentFixture<BetsHistoryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BetsHistoryComponent]
    });
    fixture = TestBed.createComponent(BetsHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
