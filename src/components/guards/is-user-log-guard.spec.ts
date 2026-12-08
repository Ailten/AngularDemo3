import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { isUserLogGuard } from './is-user-log-guard';

describe('isUserLogGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => isUserLogGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
