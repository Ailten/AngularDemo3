import { HttpInterceptorFn } from '@angular/common/http';

export const addTokenInterceptor: HttpInterceptorFn = (req, next) => {

  // heer should be, inject service, get token.

  // if has a token.
  if (true){

    // copy request, to add parameter in header.
    const copyReq = req.clone({
      setHeaders: { test: `hello world ------------->` },
    });

    return next(copyReq);

  }


  return next(req);

};
