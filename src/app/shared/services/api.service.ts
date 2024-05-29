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

export class APIService {
  isLoggedIn = false;
  token: any;
  private currentUserSubject: BehaviorSubject<User>;
  public currentUser: Observable<User>;
  public username: string = '';
  constructor(
    private http: HttpClient,
    private env: EnvService,
    private route: Router
  ) {
    let ROYALTOKEN_KEY:any = localStorage.getItem('ROYALTOKEN_KEY');
    this.currentUserSubject = new BehaviorSubject<User>(JSON.parse(ROYALTOKEN_KEY));
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User {
    return this.currentUserSubject.value;
  }

  getClientIPV4() {
    return this.http.get('https://api.ipify.org?format=json').pipe(
      tap((ipv4: any) => {
        return ipv4;
      }),
    );
  }

  getTvIframe(data:any) {
    return this.http.post(this.env.LIVE_TV_URL_FATCH, data).pipe(
      tap((res: any) => {
        return res;
      }),
    );
  }

  getMenu() {
    const data={};
    //return this.http.get<any>(this.env.API_URL + 'fancy/dashboard-front-menu-list') // , {headers: headers}
    return this.http.post(this.env.API_URL + 'fancy/dashboard-front-menu-list',data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

/*getCricketMenuList() {
    return this.http.get<any>(this.env.API_URL + 'dashboard-front-menu-list-new' ) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }*/

  getDashboard() {
    //return this.http.get<any>(this.env.API_URL + 'fancy/dashboard-list') // , {headers: headers}
    const data={};
    return this.http.post(this.env.API_URL + 'fancy/dashboard-list',data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getEventlist() {
    const data={};
    //return this.http.get<any>(this.env.API_URL + 'fancy/event-app-list?platform=desktop') // , {headers: headers}
    return this.http.post(this.env.API_URL + 'fancy/event-app-list?platform=desktop', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getInplaylist() {
    const data={};
    //return this.http.get<any>(this.env.API_URL + 'fancy/event-inplay-today-tomorrow?platform=desktop') // , {headers: headers}
    return this.http.post(this.env.API_URL + 'fancy/event-inplay-today-tomorrow?platform=desktop',data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }
  getLanInplaylist() {
    const data={};
    //return this.http.get<any>(this.env.API_URL + 'fancy/event-inplay-today-tomorrow?platform=desktop') // , {headers: headers}
    return this.http.post(this.env.API_URL + 'fancy/landing-event-inplay-today-tomorrow?platform=desktop',data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }
  getFavoritelist() {
    const data={};
    //return this.http.get<any>(this.env.API_URL + 'fancy/event-inplay-today-tomorrow?platform=desktop') // , {headers: headers}
    return this.http.post(this.env.API_URL + 'fancy/favorite-eventlist',data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }
  addFavorite(eid:any) {
    const data={eid};
    //return this.http.get<any>(this.env.API_URL + 'fancy/event-inplay-today-tomorrow?platform=desktop') // , {headers: headers}
    return this.http.post(this.env.API_URL + 'fancy/add-favorite',data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }
  removeFavorite(eid:any) {
    const data={eid};
    //return this.http.get<any>(this.env.API_URL + 'fancy/event-inplay-today-tomorrow?platform=desktop') // , {headers: headers}
    return this.http.post(this.env.API_URL + 'fancy/remove-favorite',data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  geteventDetail(id:any) {
    //console.log('Inside geteventDetail of api service');
    const data={id};
    //return this.http.get<any>(this.env.API_URL + 'fancy/dashboard-detail/' + id) // , {headers: headers}
    return this.http.post(this.env.API_URL + (window.localStorage.getItem('ROYALTOKEN_KEY') ? 'fancy/dashboard-detail/' : 'fancy/dashboard-detail-offline/1'),data) // , {headers: headers}
      .pipe(
        retry(4),
        tap((res: any) => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }
  /*getScoreboardData(eventId:any) {
    return this.http.get<any>('https://smapi.j9exch.club/api/get-scorecard?event_id=' + eventId) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
           // location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }*/

  getScoreboardData(eventId:any) {
    const data={"event_id":eventId}
    return this.http.post<any>('https://smapi.j9exch.club/api/show-scorecard' , data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
           // location.reload(true);
          }
          return res;
        }),
        shareReplay()
      );
  }

  getCricketMenuList() {

    return this.http.get<any>(this.env.API_URL + 'fancy/dashboard-front-menu-list' ) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
    //      console.log('inside getCricketMenuList in api');
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
      //      console.log('inside getCricketMenuList in api');
          }
          return res;
        }),
        shareReplay()
      );
  }

  getOddsData(data:any) {
    return this.http.post<any>(this.env.API_ODDS_URL + 'get_odds' , data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getOddsData1(data:any) {
    return this.http.post<any>(this.env.API_ODDS_URL + 'm/get_odds' , data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getPLMatchoddANDBookmaker(data:any) {
    return this.http.post<any>(this.env.API_URL + 'fancy/profit-loss-matchodd-bookmaker' , data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  deleteUnmatchedBet(data:any) {
    return this.http.post<any>(this.env.API_URL + 'delete-bet' , data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getMatchedUnmatchedBet(id:any) {
    return this.http.get<any>(this.env.API_URL + 'fancy/user-match-unmatch-data/' + id) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getBetList(data:any) {
    return this.http.post<any>(this.env.API_URL + 'fancy/get-betlist', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getRules() {
    return this.http.get<any>(this.env.API_URL + 'fancy/rules') // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getCCDetail(id:any) {
    return this.http.get<any>(this.env.API_URL + 'fancy/event-lottery/' + id) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getBinaryDetail(id:any) {
    return this.http.get<any>(this.env.API_URL + 'fancy/event-binary/' + id) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getElectionDetail(id:any) {
    return this.http.get<any>(this.env.API_URL + 'fancy/event-election/' + id) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getCasionUrl(data:any) {
    return this.http.get<any>(this.env.API_URL + 'awc/login?'+ data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }
  getEvolution(data:any) {
    return this.http.post<any>(this.env.API_URL + 'evolution/evolution-auth', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getCasionList(data:any) {
    return this.http.get<any>(this.env.API_GAME_URL + 'awc/awcgamelist') // , {headers: headers}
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

  /*getCasionUrl(data) {
    return this.http.post<any>(this.env.API_GAME_URL + 'awc/login', data) // , {headers: headers}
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
  }*/

  fundTransfer(data:any) {
    return this.http.post<any>(this.env.API_URL + 'casino/transaction', data) // , {headers: headers}
      .pipe(
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }
  getJackportGrid(id:any) {
    return this.http.get<any>(this.env.API_URL + 'fancy/event-jackpot-dynamic-list/' + id) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }


  getJackportList(data:any) {
    return this.http.post<any>(this.env.API_URL + 'fancy/event-jackpot-list', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  getJackpotFanyKhado(id:any, slug: string) {
    return this.http.get<any>(this.env.API_URL + 'event-jackpot-' + slug + '/' + id) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

getMyMarket() {
    return this.http.get<any>(this.env.API_URL + 'market-list') // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }
  getJackpotDetail(data:any) {
    return this.http.post<any>(this.env.API_URL + 'fancy/event-jackpot-detail', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

  openCurrentBet(data:any) {
    return this.http.post<any>(this.env.API_URL + 'fancy/eventwise-current-bets', data) // , {headers: headers}
      .pipe(
        retry(4),
        tap(res => {
          if ([444, 403].indexOf(res.code) !== -1) {
            // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
            location.reload();
          }
          return res;
        }),
        shareReplay()
      );
  }

}
