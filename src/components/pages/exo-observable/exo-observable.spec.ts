import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExoObservable } from './exo-observable';

describe('ExoObservable', () => {
  let component: ExoObservable;
  let fixture: ComponentFixture<ExoObservable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExoObservable],
    }).compileComponents();

    fixture = TestBed.createComponent(ExoObservable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
