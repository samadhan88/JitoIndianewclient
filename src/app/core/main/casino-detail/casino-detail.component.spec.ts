import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CasinoDetailComponent } from './casino-detail.component';

describe('CasinoDetailComponent', () => {
  let component: CasinoDetailComponent;
  let fixture: ComponentFixture<CasinoDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CasinoDetailComponent]
    });
    fixture = TestBed.createComponent(CasinoDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
