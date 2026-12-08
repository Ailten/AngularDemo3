import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExoWordle } from './exo-wordle';

describe('ExoWordle', () => {
  let component: ExoWordle;
  let fixture: ComponentFixture<ExoWordle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExoWordle],
    }).compileComponents();

    fixture = TestBed.createComponent(ExoWordle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
