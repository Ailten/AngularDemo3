import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exo92 } from './exo-9-2';

describe('Exo92', () => {
  let component: Exo92;
  let fixture: ComponentFixture<Exo92>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exo92],
    }).compileComponents();

    fixture = TestBed.createComponent(Exo92);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
