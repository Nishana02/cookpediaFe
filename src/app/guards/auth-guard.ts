import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

  const router=inject(Router)

  if (localStorage.getItem('token')) {
    return true
  } else {
    alert("UnAuthorized Access, please login..")
    router.navigateByUrl("/login")
    return false
  }

};
