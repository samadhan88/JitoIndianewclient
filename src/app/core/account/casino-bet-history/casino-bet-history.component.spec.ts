import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CasinoBetHistoryComponent } from './casino-bet-history.component';

describe('CasinoBetHistoryComponent', () => {
  let component: CasinoBetHistoryComponent;
  let fixture: ComponentFixture<CasinoBetHistoryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CasinoBetHistoryComponent]
    });
    fixture = TestBed.createComponent(CasinoBetHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
