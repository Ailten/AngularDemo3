import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserLoginService } from '../services/user-login-service';

export const isUserLogGuard: CanActivateFn = (route, state) => {

  // check if an user is log.
  let _userLoginService = inject(UserLoginService);
  if(! _userLoginService.isUserLog()){

    // if no user log, redirect to another route.
    let _router = inject(Router);
    return _router.parseUrl('/exercices/exo-9-1');

  }

  // if user is log, allow to continue to the route ask.
  return true;
};
