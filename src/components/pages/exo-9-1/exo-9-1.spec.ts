import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exo91 } from './exo-9-1';

describe('Exo91', () => {
  let component: Exo91;
  let fixture: ComponentFixture<Exo91>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exo91],
    }).compileComponents();

    fixture = TestBed.createComponent(Exo91);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
