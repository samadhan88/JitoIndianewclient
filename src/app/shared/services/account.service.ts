import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {tap, retry, shareReplay} from 'rxjs/operators';
import {Observable, BehaviorSubject} from 'rxjs';
import {EnvService} from './env.service';
import {User} from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  constructor(private http: HttpClient,
    private env: EnvService,
    private route: Router) { }

  getUserProfile() {
    return this.http.get(this.env.API_URL + 'fancy/user-profile').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }

  getActivitylog() {
    return this.http.get(this.env.API_URL + 'fancy/history/activity-log').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }
  getAccountStatment(data:any) {
    let bSubject = new BehaviorSubject({ status: 2, data: null });

    //return bSubject

    return this.http.post<any>(this.env.API_URL + 'fancy/transaction-account-statement', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }
  depositAmount(data:any) {
    // let bSubject = new BehaviorSubject({ status: 2, data: null });
 
     //return bSubject
 
     return this.http.post<any>(this.env.API_URL + 'deposit-amount', data) // , {headers: headers}
       .pipe(
         retry(1),
         tap(res => {
           if ([444, 403].indexOf(res.code) !== -1) {
             // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
             //location.reload(true);
           }
           return res;
         }),
         shareReplay()
       );
   }
   withdrawAmount(data:any) {
    // let bSubject = new BehaviorSubject({ status: 2, data: null });
 
     //return bSubject
 
     return this.http.post<any>(this.env.API_URL + 'withdraw-amount', data) // , {headers: headers}
       .pipe(
         retry(0),
         tap(res => {
           if ([444, 403].indexOf(res.code) !== -1) {
             // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
             //location.reload(true);
           }
           return res;
         }),
         shareReplay()
       );
   }
  gettransaction(data:any) {
    let bSubject = new BehaviorSubject({ status: 2, data: null });

    //return bSubject

    return this.http.post<any>(this.env.API_URL + 'fancy/transaction-history', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }
  getLiveBets(data:any) {
    return this.http.post<any>(this.env.API_URL + 'fancy/current-bets', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }
  getBetHistory(data:any, endpoint:string) {
    return this.http.post<any>(this.env.API_URL + endpoint, data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }

  getcasinoBetHistory(data:any, endpoint:string) {
    return this.http.post<any>(this.env.API_URL + endpoint, data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }
  getCasionUrl(data:any) {
    return this.http.post<any>(this.env.API_URL + 'casino/game-url', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }

  getbetProfitLoss(data:any) {
    let bSubject = new BehaviorSubject({ status: 2, data: null });

    //return bSubject

    return this.http.post<any>(this.env.API_URL + 'fancy/transaction/betting-profit-loss', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }
  getRequestDetail(data:any) {
    return this.http.post<any>(this.env.API_URL + 'activities', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }
  getBankDetail(type:any) {
    return this.http.get<any>(this.env.API_URL + 'get-bank-details?type=' + type) // , {headers: headers}http://65.0.199.160/FancyFairClient/public/api/get-bank-details
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api http://65.0.199.160/FancyFairClient/public/api/activities
            //location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }
}
