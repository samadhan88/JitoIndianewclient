import {Injectable} from '@angular/core';
import {HttpRequest, HttpHandler, HttpEvent, HttpInterceptor} from '@angular/common/http';
import {Observable} from 'rxjs';

import * as CryptoJS from 'crypto-js';
import { AuthService } from '../services/auth.service';

@Injectable()
export class BasicAuthInterceptor implements HttpInterceptor {
  enableEncryption: any = false;
  orignalHash: string = '';

  constructor(private authenticationService: AuthService) {
  }

  private generateRandom(length:number) {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }

  private generateHash() {
    // const time = moment().format();
    const time = new Date().getTime();
    let resData = this.generateRandom(6);
    resData += time;
    this.orignalHash = resData;
    // console.log('signature', resData);
    const secretKeyBytes = '$omemeta$alt';
    const signatureBytes = CryptoJS.HmacSHA256(resData, secretKeyBytes);
    const signatureBase64String = CryptoJS.enc.Base64.stringify(signatureBytes);
    //  console.log('signatureBase64', signatureBase64String);
    return signatureBase64String;

  }

  // intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
  //   // add authorization header with basic auth credentials if available
  //   const currentUser: any = this.authenticationService.currentUser;
  //   if (currentUser && currentUser.source && currentUser.source._value && currentUser.source._value.token && request.url.indexOf(':8443') === -1) {
  //     let urlTmp = request.url;
  //     let bodyTmp = request.body;
  //     if (request.method.toLocaleUpperCase() === 'POST') {
  //       if (bodyTmp === null) {
  //         bodyTmp = {tnp: this.orignalHash};
  //       } else {
  //         bodyTmp.tnp = this.orignalHash;
  //       }
  //     } else if (request.method.toLocaleUpperCase() === 'GET') {
  //       urlTmp += request.url.indexOf('?') > -1 ? '&tnp=' + this.orignalHash : '?tnp=' + this.orignalHash;
  //     }
  //     if (request.url !== 'https://api.ipify.org?format=json') {
  //       request = request.clone({
  //         setHeaders: {
  //           Authorization: `Bearer ${currentUser.source._value.token}`,
  //           'content-type': `application/json`,
  //           encryption: this.enableEncryption,
  //           hash: this.generateHash(),
  //           platform: 'web',
  //           apiversion: '1.0',
  //         },
  //         url: urlTmp,
  //         body: bodyTmp
  //       });
  //     } else {
  //       request = request.clone({
  //         setHeaders: {
  //           'Access-Control-Allow-Origin': 'https://royalhub.io',
  //           'content-type': `application/json`,
  //         },
  //         url: urlTmp,
  //         body: bodyTmp
  //       });
  //     }
  //
  //   } else {
  //     request = request.clone({
  //       setHeaders: {
  //         'content-type': `application/json`,
  //         'encryption': this.enableEncryption,
  //         'hash': this.generateHash(),
  //         'platform': 'web',
  //         'apiversion': '1.0',
  //         'Access-Control-Allow-Origin': '*',
  //         'Access-Control-Allow-Credentials': 'true'
  //       }
  //     });
  //   }
  //
  //   return next.handle(request);
  // }
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
// add auth header with jwt if user is logged in and request is to the api url
    const currentUser = this.authenticationService.currentUserValue;
    const isLoggedIn = currentUser && currentUser.token;
    const isApiUrl = request.url.startsWith(request.url);
    if (isLoggedIn && isApiUrl) {
      let urlTmp = request.url;
      //console.log('urlTmp:' + urlTmp);
      let bodyTmp = request.body;
      let hash = this.generateHash()
      if (request.method.toLocaleUpperCase() === 'POST' && urlTmp!='https://api2.dbm9.com/api/tv-stream' && !request.url.includes('show-scorecard')) {
        if (bodyTmp === null) {
          bodyTmp = {tnp: this.orignalHash};
        } else {
          bodyTmp.tnp = this.orignalHash;
        }
      } else if (request.method.toLocaleUpperCase() === 'GET') {
        urlTmp += request.url.indexOf('?') > -1 ? '&tnp=' + this.orignalHash : '?tnp=' + this.orignalHash;
      }
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${currentUser.token}`,
          platform: 'web',
          'Access-Control-Allow-Origin':'https://lucky11exch.com/',
          'Access-Control-Allow-Credentials': 'true',
          hash: hash,
          apiversion: '1.0.0'
        },
        url: urlTmp,
        body: bodyTmp
      });
    }


    return next.handle(request);
  }
}
