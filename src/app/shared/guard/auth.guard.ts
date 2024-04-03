import {Injectable} from '@angular/core';
import {CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router} from '@angular/router';
import {Observable} from 'rxjs';
import {AuthService} from '../services/auth.service';
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    let ROYALTOKEN_KEY :any = localStorage.getItem('ROYALTOKEN_KEY');
    if (localStorage.getItem('ROYALTOKEN_KEY') && JSON.parse(ROYALTOKEN_KEY).is_password_updated) {
// logged in so return true
      return true;
    }

// update pass in so return false
    if (localStorage.getItem('ROYALTOKEN_KEY') && !JSON.parse(ROYALTOKEN_KEY).is_password_updated) {
      this.router.navigate(['/']);
      return false;
    }

    // not logged in so redirect to login page with the return url
    this.router.navigate(['/']);
    return false;
  }
}

/****************************************************************************
 @PURPOSE : Dont allow authirized pages to get accessed. (Before Login)
 @PARAMETERS : N/A
 @RETURN : <boolean>
 /****************************************************************************/
@Injectable()
export class CanAuthActivate implements CanActivate {
  constructor(private router: Router , private auth: AuthService) {
  }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const currentUser = this.auth.currentUserValue;
    // console.log(currentUser);
    if (currentUser) {
      return true;
    } else {
      this.router.navigate(['/']);
      return false;
    }

    this.router.navigate(['/'], {queryParams: {returnUrl: state.url}});
    return false;
  }
}

/****************************************************************************
 @PURPOSE : Dont allow authirized pages to get accessed. (Before Login)
 @PARAMETERS : N/A
 @RETURN : <boolean>
 /****************************************************************************/
 @Injectable()
 export class CanDetailActivate implements CanActivate {
   constructor(private router: Router , private auth: AuthService) {
   }
   canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
     const currentUser = this.auth.currentUserValue;
     // console.log(currentUser);
     if (currentUser) {
       return true;
     } else {
       this.router.navigate(['/login']);
       return false;
     }
 
     this.router.navigate(['/'], {queryParams: {returnUrl: state.url}});
     return false;
   }
 }

/****************************************************************************
 @PURPOSE : Dont allow public pages to get accessed. (After Login)
 @PARAMETERS : N/A
 @RETURN : <boolean>
 /****************************************************************************/
@Injectable()
export class CanLoginActivate implements CanActivate {
  constructor(private router: Router) {
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    console.log('can logout activate called', localStorage.getItem('ROYALTOKEN_KEY'));
    if (!localStorage.getItem('ROYALTOKEN_KEY')) {
      console.log('returning true', localStorage.getItem('ROYALTOKEN_KEY'));
      return true;

    }
    this.router.navigate(['/']);
    return false;
  }
}

/****************************************************************************
 @PURPOSE : Dont allow authirized pages to get accessed. (Before Login)
 @PARAMETERS : N/A
 @RETURN : <boolean>
 /****************************************************************************/
@Injectable()
export class CanChangePasswordActivate implements CanActivate {
  constructor(private router: Router) {
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    console.log('can login activate called', localStorage.getItem('accessToken'));
    let ROYALTOKEN_KEY:any = localStorage.getItem('ROYALTOKEN_KEY');
    if (localStorage.getItem('ROYALTOKEN_KEY') && JSON.parse(ROYALTOKEN_KEY).is_password_updated === 0) {
      return true;
    }
// console.log('returning false', this.getToken("accessToken"))
    this.router.navigate(['/']);
    return false;
  }
}
