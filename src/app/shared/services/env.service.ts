import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
export let sysconfig: any;

@Injectable({
  providedIn: 'root',
})
export class EnvService {
  ISENV = 10001;
  CURRANT_THEME = 10001;

  //  operatorId = 1;            //JeetoIndia theme-01
  //  operatorId = 10001;            //Betbuzz365 theme-02





  // API_URL = 'http://65.0.199.160/DevRoyalhubClient/public/api/';
  // API_ODDS_URL = 'http://65.0.199.160:3000/app/';
  //API_GAME_URL= 'https://gameapi.fancybet.io/api/';

  API_URL = environment.API_URL;
  API_ODDS_URL = environment.API_ODDS_URL;
  API_GAME_URL = environment.API_GAME_URL;

  LIVE_GAME_1_D_URL = 'https://d2.fawk.app/#/splash-screen/';
  LIVE_GAME_1_M_URL = 'https://m2.fawk.app/#/splash-screen/';
  LIVE_GAME_2_URL = 'https://faas.sports999.in/#/fs?'; // prod
  // LIVE_GAME_2_URL = 'http://livegame.marutix.com/#/fs?'; 1630984988 https://score.appleexch.co/#/?params=
  LIVE_TV_URL = 'https://dreamexch9.co.in/new-channel-list.php?mid=';
  // LIVE_SCORE_URL = 'https://scoreboard.dbm9.com/fscoreboard.php?v=';
  LIVE_SCORE_URL = 'https://score.appleexch.co/#/?params=';
  //LIVE_TV_URL_FATCH = 'https://data.fancybet.io/api/tv-nstreamapi';
  LIVE_TV_URL_FATCH = 'https://api.fancybet.io/api/tv-nstreamapi';
  INACTIVE_USER_TIME_THRESHOLD = 60000;
  USER_ACTIVITY_THROTTLER_TIME = 1000;
  IS_CONTINUES_CALL = false;
  GET_BALANCE_TIME: number = 1000;
  SYS_CONFIG = 0;
  ROYALTOKEN_KEY: any = 'cf57b806c1835f7dad13e3d334db958b'; // ROYALHUBIO KEY

  constructor() {
    this.ROYALTOKEN_KEY = this.ROYALTOKEN_KEY + this.CURRANT_THEME;
    sysconfig = this.themeDefaultSetting(this.CURRANT_THEME);
  }

  themeDefaultSetting(theme: number): any {
    switch (theme) {
      case 1:
        return {
          assetsUrl: '/assets/images/',
          uploadsUrl: '',
          operatorId: '1',
          system_key: 'skysportkMDIJiLCPC',
          logo: '/assets/image/logo/711bat.png',
          favIcon: '/assets/image/logo/711fevicon.png',
          logo_small: '/assets/image/711fevicon.ico',
          loginbg: '/assets/image/logo/KV-pic-9wickets1.png',
          theme_id: '1',
          systemname: 'Welcome in 711Bat',
          isActiveSYS: -1,
          systemInActiveMsg: '',
          primaryColor: '#16ACAB',
          themeClass: 'operator-id-1',
          apkdownloadLink: '/download/LCX247.apk',
          fbLink: '',
          whLink: '',
          downloadTag: '711bat.com',
          loader: '/assets/image/lcxloader.gif',
          popupbgimage: '/assets/image/KV-pic-agunbet.png',
          infoEmail: 'info@711bat.com'
        };
        break;
      case 10001:
        return {
          assetsUrl: '/assets/images/',
          uploadsUrl: '',
          operatorId: '10001',
          system_key: '1B1CzpjhoxaH',
          logo: '/assets/image/logo/Lucky-11-logo.png',
          favIcon: '/assets/image/logo/Lucky 11.ico',
          logo_small: '/assets/image/Lucky 11.ico',
          loginbg: '/assets/image/logo/KV-pic-9wickets1.png',
          theme_id: '1',
          systemname: 'Welcome in Lucky11exch',
          isActiveSYS: -1,
          systemInActiveMsg: '',
          primaryColor: '#16ACAB',
          fbLink: 'https://www.facebook.com/groups/546487835985260/?ref=share',
          whLink: 'https://api.whatsapp.com/send?phone=9233775439',
          themeClass: 'operator-id-1',
          apkdownloadLink: '/download/Baji365.apk',
          downloadTag: 'Lucky11exch.com',
          loader: '/assets/image/lcxloader.gif',
          popupbgimage: '/assets/image/KV-pic-baji.png',
          infoEmail: 'info@lucky11exch.com'
        };
        break;
        case 10019:
        return {
          assetsUrl: '/assets/images/',
          uploadsUrl: '',
          operatorId: '10019',
          system_key: 'GPoz45iohEuP',
          logo: '/assets/image/logo/711bat.png',
          favIcon: '/assets/image/logo/711fevicon.png',
          logo_small: '/assets/image/711fevicon.ico',
          loginbg: '/assets/image/logo/KV-pic-9wickets1.png',
          theme_id: '1',
          systemname: 'Welcome in 711Bat',
          isActiveSYS: -1,
          systemInActiveMsg: '',
          primaryColor: '#16ACAB',
          fbLink: 'https://www.facebook.com/groups/546487835985260/?ref=share',
          whLink: 'https://api.whatsapp.com/send?phone=9233775439',
          themeClass: 'operator-id-1',
          apkdownloadLink: '/download/Baji365.apk',
          downloadTag: 'betbuzz365.me',
          loader: '/assets/image/lcxloader.gif',
          popupbgimage: '/assets/image/KV-pic-baji.png',
          infoEmail: 'info@betbuzz365.me'
        };
        break;



  

    }
  }
}
