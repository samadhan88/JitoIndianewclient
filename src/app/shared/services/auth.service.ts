import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {tap, retry, shareReplay} from 'rxjs/operators';
import {Observable, BehaviorSubject} from 'rxjs';
import {EnvService} from './env.service';
import {User} from '../models/user';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  isLoggedIn = false;
  token: any;
  public username: string = '';
  public asList: string = '';
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<User>;

  constructor(
    private http: HttpClient,
    private env: EnvService,
    private route: Router
  ) {
    let ROYALTOKEN_KEY:any= localStorage.getItem('ROYALTOKEN_KEY');
    this.currentUserSubject = new BehaviorSubject<User>(JSON.parse(ROYALTOKEN_KEY));
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User {
    return this.currentUserSubject.value;
  }

  isLoggedIn1() {
    if (localStorage.getItem('ROYALTOKEN_KEY')) {
      return true;
    }
    return false;
  }

  login(data:any) {
    this.username= data.username;
    var key = CryptoJS.enc.Hex.parse('0123456789abcdef0123456789abcdef');
    var iv  = CryptoJS.enc.Hex.parse('abcdef9876543210abcdef9876543210');
    return this.http.post(this.env.API_URL + 'login', data).pipe(
      tap((token: any) => {
        if (token.status === 1) {
          //console.log('Inside login value of token.data is:' + token.data);
         const decrypted = this.stringDecryption(token.data);
            //this.asList=decrypted.substring(0, decrypted.length - 1);;
            //const obj = JSON.parse(this.asList);
      //console.log('Inside login value of decrypted is:' + this.asList);
         //   console.log('Inside login value of res is:' + JSON.stringify(decrypted));
          localStorage.setItem('ROYALTOKEN_KEY', JSON.stringify(decrypted));
          localStorage.setItem('isBannershow', '0');
          this.token = decrypted;
          this.isLoggedIn = true;
          this.currentUserSubject.next(this.token);
        }
        return token;
      }),
    );
  }

  stringEncryption(data: any) {
    var key = CryptoJS.enc.Hex.parse('0123456789abcdef0123456789abcdef');
    var iv  = CryptoJS.enc.Hex.parse('abcdef9876543210abcdef9876543210');
    var encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), key, {iv:iv, padding: CryptoJS.pad.ZeroPadding}).toString();
    return encrypted;
  }
  stringDecryption(data: any) {
    //console.log('Inside stringDecryption value of data is:' + data);
    var key = CryptoJS.enc.Hex.parse('0123456789abcdef0123456789abcdef');
    var iv  = CryptoJS.enc.Hex.parse('abcdef9876543210abcdef9876543210');
    let decrypted = CryptoJS.AES.decrypt(data, key, {iv:iv, padding: CryptoJS.pad.ZeroPadding}).toString(CryptoJS.enc.Utf8);
    this.asList=this.cleanString(decrypted);
    //console.log('Inside stringDecryption value of this.asList is:' + this.asList);
    const obj = JSON.parse(this.asList);
    //console.log('Inside stringDecryption value of obj is:' + JSON.stringify(obj));
    return obj;
  }

  cleanString(input:any) {
    //console.log('Inside cleanString value of input is:' + input);
    var output = "";
    for (var i=0; i< input.length; i++) {
        if (input.charCodeAt(i) <= 127 && input.charCodeAt(i) > 16) {
            output += input.charAt(i);
           // console.log('I:'+ i +' input[i]:'+ input[i] + ' input.charCodeAt(i):' + input.charCodeAt(i));
        }
    }
    return output;
}

  recaptchaCode() {
    return this.http.get(this.env.API_URL + 'get-captcha').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }

  getLandingDetail() {
    return this.http.get(this.env.API_URL + 'landing-detail').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }
  getLandingEventDetail(type:any) {
    return this.http.get(this.env.API_URL + 'fancy/landing-api/?type=' + type).pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }
  getSportCount() {
    return this.http.get(this.env.API_URL + 'fancy/sports-count').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }
  getnewsData() {
    return this.http.get(this.env.API_URL + 'fancy/news').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }
  getLandingTeenpatti() {
    return this.http.get(this.env.API_URL + 'fancy/teenpatti-data').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }

  getSiteMode() {
    return this.http.get(this.env.API_URL + 'site-mode').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }

  changePassword(data:any) {
    return this.http.post(this.env.API_URL + 'fancy/change-password', data).pipe(
      tap((token: any) => {
        return token;
      }),
    );
  }

  logout() {
    return this.http.get(this.env.API_URL + 'fancy/logout')
      .pipe(
        tap(data => {
          localStorage.clear();
          sessionStorage.clear();
          this.currentUserSubject.next(null);
          this.isLoggedIn = false;
          delete this.token;
          return data;
        })
      );
  }

  updateBetOptions(data: any) {
    return this.http.post(this.env.API_URL + 'fancy/set-bet-options', data).pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }
  removeBetOptions(data: any) {
    return this.http.post(this.env.API_URL + 'fancy/remove-bet-options', data).pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }
  getBetOptions(data: any) {
    return this.http.post(this.env.API_URL + 'fancy/get-bet-options', data).pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }
  setBetOptions(data: any) {
    return this.http.post(this.env.API_URL + 'fancy/set-bet-options-new', data).pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }

  getUserProfile() {
    return this.http.get(this.env.API_URL + 'fancy/user-profile').pipe(
      tap((code: any) => {
        return code;
      }),
    );
  }

  accessDenide() {
    localStorage.clear();
    sessionStorage.clear();
    this.currentUserSubject.next(null);
    this.isLoggedIn = false;
    delete this.token;
    this.route.navigate(['/']);
  }

  headerCall(type = '') {
    // const headers = new HttpHeaders({
    //     'Authorization': 'Bearer ' + this.token['token'],
    //     'content-type': 'application/json'
    // });

    return this.http.post<any>(this.env.API_URL + 'fancy/user-data' + type, {})
      .pipe(
        retry(4),
        tap(user => {
          // sessionStorage.setItem('userData', JSON.stringify({
          //   username: user.data.userName,
          //   balance: user.data.balance.balance,
          //   expose: user.data.balance.expose
          // }));
          // sessionStorage.setItem('betOption', JSON.stringify({betOption: user.data.betOption}));
          // if (user.status === 0 && user.code === 444) {
          //   this.accessDenied();
          // }
          if ([444, 403,400].indexOf(user.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            this.accessDenide();
            location.reload();
          }
          return user;
        }, err => {
          if (err.status === 0 && err.code === 444) {
            this.accessDenide();
          }
        }),
        shareReplay()
      );
  }

  getToken() {
    let ROYALTOKEN_KEY:any = localStorage.getItem('ROYALTOKEN_KEY')
    this.token = JSON.parse(ROYALTOKEN_KEY);
    return JSON.parse(ROYALTOKEN_KEY);
  }

  accessDenied() {
    localStorage.clear();
    sessionStorage.clear();
    this.currentUserSubject.next(null);
    this.isLoggedIn = false;
    delete this.token;
    return false;
  }

  SignUp(data:any) {
    return this.http.post(this.env.API_URL + 'fancy/app-user/client/create', data).pipe(
      tap((token: any) => {
        if (token.status === 1) {
          //localStorage.setItem('ROYALTOKEN_KEY', JSON.stringify(token.data));
          //localStorage.setItem('isBannershow', '0');
          this.token = token.data;
          this.isLoggedIn = true;
          this.currentUserSubject.next(this.token);
        }
        return token;
      }),
    );
  }

  forgotpass(data:any) {
    this.username= data.username;
    console.log('Inside login of authservice value of data is:' + JSON.stringify(data));   
    return this.http.post(this.env.API_URL + 'fancyfair/forgotPassword', data).pipe(
      tap((token: any) => {
        if (token.status === 1) {
         // localStorage.setItem('ROYALTOKEN_KEY', JSON.stringify(token.data));
         // localStorage.setItem('isBannershow', '0');
          this.token = token.data;
          this.isLoggedIn = true;
          this.currentUserSubject.next(this.token);
        }
        return token;
      }),
    );
  }

  isUserExistNew(data:any) {
    return this.http.post(this.env.API_URL + 'fancyfair/forgotPassword/is-username-exist', data).pipe(
      tap((token: any) => {
        if (token.status === 1) {
          //localStorage.setItem('ROYALTOKEN_KEY', JSON.stringify(token.data));
          //localStorage.setItem('isBannershow', '0');
          this.token = token.data;
          this.isLoggedIn = true;
          this.currentUserSubject.next(this.token);
        }
        return token;
      }),
    );
  }

}
