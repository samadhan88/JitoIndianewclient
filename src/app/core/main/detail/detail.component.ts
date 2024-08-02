import { DatePipe } from '@angular/common';
import { Component, Injector, HostListener, ViewChild, ElementRef } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { BaseComponent } from 'src/app/shared/components/common.component';
import { APIService } from 'src/app/shared/services/api.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { BetplaceService } from 'src/app/shared/services/betplace.service';
import { BroadcastService } from 'src/app/shared/services/broadcast.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { SharedataService } from 'src/app/shared/services/sharedata.service';
import {  ParamMap } from '@angular/router'

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent extends BaseComponent {
  @ViewChild('tvIframe') tvIframe: ElementRef;
  @ViewChild('tvIframe1') tvIframe1: ElementRef;
  @ViewChild('iframeLoad1', { static: false }) iframeLoad1: ElementRef;
  showMinMaxPopup = false;
  showFancyMinMaxPopup = false;
  showBookMinMaxPopup = false;
  alertData: any = {};
  showTv = true;
  matchOddWin: any;
  isFavorite:any;
  matchOddLose: any;
  matchOddPL3: any;
  matchTiedWin: any;
  matchTiedLose: any;
  bookmakerWin = 0;
  bookmakerLose = 0;
  matchOddIndex = -1;
  matchTiedIndex = -1;
  matchWinnerIndex = -1;
  bookIndex = -1;
  bookMarketIndex = -1;
  fancyDataIndex = -1;
  ballByBallDataIndex = -1;
  fancy3DataIndex = -1;
  oddEvenIndex = -1;
  matchOddPrice: any;
  matchTiedPrice: any;
  bookmakerPrice: any;
  isMobile = false;
  fancyPrice: any;
  ballByBallPrice: any;
  fancy3Price: any;
  oddevenPrice: any;
  matchOddBetPrice: any;
  matchTiedBetPrice: any;
  fancyBetPrice: any;
  ballByBallBetPrice: any;
  fancy3BetPrice: any;
  oddEvenPrice: any;
  bookmakerBetPrice: any;
  bindSCOREURL: any;
  bindTVURL: any;
  csrfToken: any;
  showConfirmBet = false;
  showConfirmBookMakerBet = false;
  showConfirmFancyBet = false;
  showMatchOddLoader = false;
  showMatchTiedLoader = false;
  showBookLoader = false;
  showFancyLoader = false;
  showFancy3Loader = false;
  showBallByBallLoader = false;
  showOddEvenLoader = false;
  showBook = false;
  public loader: string = '';
  public primaryColor: string = '';
  public eventId: any = '';
  public matchId: string = '';
  public sportId: string = '';
  public dateTime: any;
  public isTv: any;
  public CLIENT_IPV4: any;
  public isTV: any;
  // **FLAGE************************************
  public isFirstCheckScore: number = 0;
  public currentTime: any;
  public currentTimeConv: any;
  public currentTimeCom: any;
  public isbetAllowed: boolean = false;
  public eventTime: any;
  public endTime: any;
  public betcolorb: any = 'back';
  public betcolorl: any = 'lay';
  public updatedTime: any;
  // **INTERVAL******************************
  public interval1000: any;
  public interval300: any;
  public isActivePlaceBetIndex: string = '';
  public isActivePlaceBetSType: string = '';
  public isActivePlaceBetArrIndx: string = '';
  public isActivePlaceBetMarket: string = '';
  public onUpdate: number = 0;
  private intervaleCase: number = 0;
  public channelId: number = 0;
  public clientIp: any;
  private navigationSubscription: any;
  public primiumheader = true;
  public hidefancyheader = false;
  public hideprimiummarket = true;
  public hidefancymarket = false;
  public tvisoff = true;
  public tvison = false;
  // **DATA-STORAGE************************************
  public matchData: any;
  public oddsData: any;
  public oddsDataOld: any;
  public marketArr: any = [];
  public currantBets: any = [];
  public fancy2PL: any = [];
  public virtual_test: any = [];
  public virtual_detail_test: any = [];
  public fancyBets: any = [];
  node: any;

  // **SINGLE-LINE-DATA************************************
  public eventTitle: string = '';
  public time: any;
  public marketId: string = '';
  public localComentory: string = '';
  public eventMsg: string = '';
  public min: number = 0;
  public max: number = 0;
  public annimationClass: string = '';


  public isScoreBoard: boolean = false;
  public isTabs: string = '';
  public isFirstLoad: boolean = false;
  public isDestroy: boolean = false;
  public isLoadFirst: boolean = false;
  public isLoadFancyPl: boolean = false;
  public isFancy3: boolean = false;
  public loaderShow: boolean = false;
  public isBetloaderShow: boolean = false;
  public isActivePlaceBet: boolean = false;
  public iurl: string = '';
  public betData: any;
  public bookBetData: any;
  public fancyBetData: any;
  public ballByBallBetData: any;
  public fancy3BetData: any;
  public oddEvenBetData: any;
  public profitLossData: any = {};
  public stackPriceArr: any = [];
  public defaultStakePrice: any;
  public eventDetailTiming: any = 0;
  public oddsTiming: any = 0;
  public activeMarket = '';
  constructor(inj: Injector,
    private sanitizer: DomSanitizer,
    private env: EnvService,
    private auth: AuthService,
    private service: APIService,
    private betServie: BetplaceService,
    public commonService: SharedataService,
    public broadcastService: BroadcastService) {
    super(inj);
    this.loader = this.env.themeDefaultSetting(this.env.CURRANT_THEME).loader;
    this.primaryColor = this.sysConfigDt.themeDefaultSetting(this.sysConfigDt.CURRANT_THEME).primaryColor;
    this.activatedRoute.params.subscribe(param => {
      this.eventId = param?.['id'];
      this.matchId = param?.['matchId'];
      this.sportId = param?.['sportId'];
      this.bindSCOREURL = this.sanitizer.bypassSecurityTrustResourceUrl('https://lucky11exch.com/score-streaming.php?match_id=' + this.eventId);
    })
    //this.bindSCOREURL = this.sanitizer.bypassSecurityTrustResourceUrl('https://sportsscore.onupdate.in/#/?params=' + this.eventId + '&param=' + this.sportId);
    //this.bindSCOREURL = this.sanitizer.bypassSecurityTrustResourceUrl('https://j9exch.club/score-streaming.php?match_id=' + this.eventId + '&sport_id=' + this.sportId);
    //this.valInit();
  }
  ngOnInit() {
    //this.spinner.show();
    this.getEventDetail();

    if (window.localStorage.getItem('eventDetailTiming')) {
      this.eventDetailTiming = window.localStorage.getItem('eventDetailTiming');
    }
    if (window.localStorage.getItem('oddsTiming')) {
      this.oddsTiming = window.localStorage.getItem('oddsTiming');
    }

    if (window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.getCurrentTime();
      this.getProfitLoss();
      this.getBetList();
      this.getSetting();
      this.getScoreboard();
      this.checkWidth(window.innerWidth);

    }
    this.broadcastService.on('updateBet').subscribe(res => {
      this.getSetting();
    });
    this.broadcastService.on('showTv').subscribe(res => {
      this.getCurrentTime();
    });

  }
  valInit() {
    this.isFirstCheckScore = 0;
    this.intervaleCase = 1;
    this.isScoreBoard = false;
    this.isTv = false;
    this.isTabs = 'live-market';
    this.isFirstLoad = false;
    this.isDestroy = false;
    //this.isLoadFirst = true;
    this.annimationClass = 'fadeInUp';
    this.isActivePlaceBet = false;
    this.isActivePlaceBetSType = '';
    //this.isBetloaderShow = false;
    //this.loaderShow = false;
    this.currantBets = [];
    // this.betlistLoading = true;

  }
  getUserData() {
    this.auth.headerCall().subscribe((res) => {
      if (res.status === 1) {
        const data = this.auth.stringDecryption(res.data);
        this.commonService.setUserdata(data);
      }
    });

  }
  liveTVURL() {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.bindSCOREURL);
  }

  Refersh() {
    console.log('Inside refresh of detail component');
    location.reload()
  }
  getClientIPV4() {
    $.get('https://api.ipify.org?format=json', (res) => {
      //    localStorage.setItem('ip', res.ip);
      this.CLIENT_IPV4 = res.ip;
      //console.log('this.CLIENT_IPV4:' + JSON.stringify(this.CLIENT_IPV4));
      this.getIframe();
    });
    // this.service.getClientIPV4().subscribe((res) => {
    //   if (res.ip) {
    //     this.CLIENT_IPV4 = res.ip;
    //   }
    // });
  }
  getBetList() {
    //this.betlistLoading = true;
    //$('#Matched-Unmatched').modal('show');
    this.changedRef.detectChanges();
    this.service.getMatchedUnmatchedBet(this.eventId).subscribe((res) => {
      if (res.status === 1 && res.data !== null) {
        this.currantBets = res.data.matched;
      } else {
        this.currantBets = [];
      }
      //this.betlistLoading = false;
      //console.log('this.currantBets:' + JSON.stringify(this.currantBets));
      this.changedRef.detectChanges();
    });
  }

  getCurrentTime() {
    console.log("this.eventId:" +this.eventId);
    
      //this.eventId = this.activatedRoute.snapshot.params?.['id'];
      console.log("this.eventId:" +this.eventId);
      //console.log("this.eventId:" +this.router.url);
      this.service.geteventDetail(this.eventId).subscribe((res) => {
        const data = this.auth.stringDecryption(res.data);
        this.channelId = data.items.channelId || null;
        console.log('this.channelId:' + this.channelId);
        this.getClientIPV4();
  
      });
  
    
  
  }
  getIframe() {
    //this.isActive = !this.isActive;
    /*if (this.isActive) {
      if (this.tvIframe !== undefined && this.tvIframe !== null) {
        this.tvIframe.nativeElement.innerHTML = 'TV Connecting.. Plz wait..';
      }*/
    //const data = {channel: this.channelNo ? this.channelNo : null, ipv4: this.CLIENT_IPV4 ? this.CLIENT_IPV4 : null}; // this.CLIENT_IPV4
    const data = { "channel": this.channelId, "ipv4": this.CLIENT_IPV4 };
    this.service.getTvIframe(data).subscribe((res) => {
      if (res.code === 200 && res.data) {
        //this.bindIframe(null);
        this.tvIframe.nativeElement.innerHTML = res.data;
        this.tvIframe1.nativeElement.innerHTML = res.data;
        //this.tvIframe.nativeElement.innerHTML = "<iframe style='height: 100%; width: 100%;' src='https:\/\/ss247.life\/api\/61b181668b8b091d060ce92b28d844fcfb37ab76\/Nstreamapi.php?chid=310&ip=152.57.209.242' frameborder='0' allowfullscreen='true' scrolling='no' ><\/iframe>";
        
        console.log('Inside getScoreboard of details component:' + this.tvIframe.nativeElement.innerHTML);
      } else {
        //this.tvIframe.nativeElement.innerHTML = "<iframe style='height: 100%; width: 100%;'  frameborder='0' allowfullscreen='true' scrolling='no' ><\/iframe>";
        //this.tvIframe1.nativeElement.innerHTML = "<iframe style='height: 100%; width: 100%;'  frameborder='0' allowfullscreen='true' scrolling='no' ><\/iframe>";
        this.tvIframe.nativeElement.innerHTML = 'Something wrong..';
        this.tvIframe1.nativeElement.innerHTML = 'Something wrong..';
        //this.bindIframe(null);
      }
    });
    /*else {
     this.tvIframe.nativeElement.innerHTML = '';
   }*/
  }
  getScoreboard() {


    this.service.getScoreboardData(this.eventId).subscribe((res) => {
      //console.log('Inside getScoreboard res:' + JSON.stringify(res));
      
       if (res?.[0]?.data != null) {
        this.iframeLoad1.nativeElement.innerHTML = res?.[0]?.data;
        console.log('Inside getScoreboard of details component' + this.iframeLoad1.nativeElement.innerHTML);
      }
      else if (res?.data != null) {
        this.iframeLoad1.nativeElement.innerHTML = res?.data;
        console.log('Inside getScoreboard of details component' + this.iframeLoad1.nativeElement.innerHTML);
      }
      else if (res != null) {
        //this.openIframe(res.data);
        //console.log('Inside getScoreboard of details component');
        this.iframeLoad1.nativeElement.innerHTML = res;
        console.log('Inside getScoreboard of details component' + this.iframeLoad1.nativeElement.innerHTML);
      }
      else {

      }

    });
  }
  getEventDetail(): void {
    if (this.interval1000) {
      clearTimeout(this.interval1000)
    }
    this.service.geteventDetail(this.eventId).subscribe((res) => {
      if (this.router.url.includes('detail')) {
        this.interval1000 = setTimeout(() => {
          this.getEventDetail();
          this.getScoreboard();
        }, +this.eventDetailTiming || 5000);
      }
      const data = this.auth.stringDecryption(res.data);
      //console.log('data:' + JSON.stringify(data));
      if (res.status === 1 && data != null) {
        try {
          this.intervaleCase = 1;
          if (res.status === 1 && data != null) {
            this.currentTime = new Date();
            this.currentTimeConv = (Number(this.currentTime.getTime())) / 1000;
            this.currentTimeCom = this.currentTimeConv.toFixed();
            this.eventTime = Number(data.items.time);
            const date = new Date(this.eventTime * 1000);
            this.dateTime = new DatePipe('en-US').transform(this.eventTime * 1000, 'medium');
            this.endTime = (Number(data.items.end_timing)) * 60;
            this.updatedTime = this.eventTime - this.endTime
            if (this.currentTimeCom >= this.updatedTime) {
              this.isbetAllowed = true;
              this.betcolorb = 'back';
              this.betcolorl = 'lay';
            }
          }
          // debugger
          if (!this.matchData) {
            this.matchData = data.items;
            if (data.items?.fancy2?.length) {
              this.activeMarket = 'fancy2'
            } else if (data.items?.oddeven?.length) {
              this.activeMarket = 'oddeven'
            } else if (data.items?.fancy3?.length) {
              this.activeMarket = 'fancy3'
            } else if (data.items?.ballbyball?.length) {
              this.activeMarket = 'ballbyball'
            }
          } else {
            if (data.items.fancy2 && data.items.fancy2.length && this.matchData.fancy2 && this.matchData.fancy2.length) {
              data.items.fancy2.forEach((obj: any) => {
                let fancy2Obj: any = this.matchData.fancy2.filter((odds: any) => odds.marketId === obj.marketId)?.[0]
                if (fancy2Obj && fancy2Obj.oddsData) {
                  obj.oddsData = fancy2Obj.oddsData;
                }
              });
            }
            this.matchData.fancy2 = data.items.fancy2;
            if (data.items.oddeven && data.items.oddeven.length && this.matchData.oddeven && this.matchData.oddeven.length) {
              data.items.oddeven.forEach((obj: any) => {
                let fancy2Obj: any = this.matchData.oddeven.filter((odds: any) => odds.marketId === obj.marketId)?.[0]
                if (fancy2Obj && fancy2Obj.oddsData) {
                  obj.oddsData = fancy2Obj.oddsData;
                }
              });
            }
            this.matchData.oddeven = data.items.oddeven;
            if (data.items.fancy3 && data.items.fancy3.length && this.matchData.fancy3 && this.matchData.fancy3.length) {
              data.items.fancy3.forEach((obj: any) => {
                let fancy2Obj: any = this.matchData.fancy3.filter((odds: any) => odds.marketId === obj.marketId)?.[0]
                if (fancy2Obj && fancy2Obj.oddsData) {
                  obj.oddsData = fancy2Obj.oddsData;
                }
              });
            }
            this.matchData.fancy3 = data.items.fancy3;
            this.matchData.ballbyball = data.items.ballbyball;
            if (data.items.ballbyball && data.items.ballbyball.length && this.matchData.ballbyball && this.matchData.ballbyball.length) {
              data.items.ballbyball.forEach((obj: any) => {
                let fancy2Obj: any = this.matchData.ballbyball.filter((odds: any) => odds.marketId === obj.marketId)?.[0]
                if (fancy2Obj && fancy2Obj.oddsData) {
                  obj.oddsData = fancy2Obj.oddsData;
                }
              });
            }
            this.matchData.ballbyball = data.items.ballbyball;
            // data.items.match_odd?.runners.forEach((obj: any) => {
            //   let runnersObj: any = this.matchData.match_odd.runners.filter((odds: any) => odds.marketId === obj.marketId)?.[0];

            // })
            if (this.matchData.match_odd?.runners?.length && data.items.match_odd?.runners?.length) {
              this.matchData.match_odd.runners.forEach((obj: any) => {
                let runnersObj: any = data.items.match_odd?.runners.filter((odds: any) => odds.marketId === obj.marketId)?.[0];
                if (runnersObj) {
                  obj = runnersObj;
                }
              })
            } else {
              this.matchData.match_odd = data.items.match_odd;
            }
            if (this.matchData.tied_match?.runners?.length && data.items.tied_match?.runners?.length) {
              this.matchData.tied_match.runners.forEach((obj: any) => {
                let runnersObj: any = data.items.tied_match?.runners.filter((odds: any) => odds.marketId === obj.marketId)?.[0];
                if (runnersObj) {
                  obj = runnersObj;
                }
              })
            } else {
              this.matchData.tied_match = data.items.tied_match;
            }
            //console.log('this.matchData.tied_match:' + JSON.stringify(this.matchData.tied_match));
            // this.matchData.match_odd.runners = data.items.match_odd?.runners;
            if (data.items.bookmaker && data.items.bookmaker.length && this.matchData.bookmaker && this.matchData.bookmaker.length) {
              data.items.bookmaker.forEach((obj: any) => {
                let fancy2Obj: any = this.matchData.bookmaker.filter((odds: any) => odds.market_id === obj.market_id)?.[0]
                if (fancy2Obj && fancy2Obj.bookmakerWin) {
                  obj.bookmakerWin = fancy2Obj.bookmakerWin;
                }
                if (fancy2Obj && fancy2Obj.bookmakerLose) {
                  obj.bookmakerLose = fancy2Obj.bookmakerLose;
                }
                fancy2Obj.runners.forEach((runnerObj: any, index: number) => {
                  if (runnerObj && runnerObj.showBetPlace) {
                    obj.runners[index].showBetPlace = runnerObj.showBetPlace;
                  }
                  if (runnerObj && runnerObj.bookmakerPrice) {
                    obj.runners[index].bookmakerPrice = runnerObj.bookmakerPrice;
                  }
                  if (runnerObj && runnerObj.bookmakerBetPrice) {
                    obj.runners[index].bookmakerBetPrice = runnerObj.bookmakerBetPrice;
                  }
                  if (runnerObj && runnerObj.bookBetData) {
                    obj.runners[index].bookBetData = runnerObj.bookBetData;
                  }
                  if (runnerObj && runnerObj.bookmakerWin) {
                    obj.runners[index].bookmakerWin = runnerObj.bookmakerWin;
                  }
                  if (runnerObj && runnerObj.bookmakerLose) {
                    obj.runners[index].bookmakerLose = runnerObj.bookmakerLose;
                  }
                })
              });
            }
            this.matchData.bookmaker = data.items.bookmaker;
          }
          //console.log(this.matchData, 'this.matchData')
          this.eventTitle = data.items.title; // SET EVENT TITLE
          this.isTV = data.items.is_tv;
          this.isFavorite=data.items.isFavorite;
          this.time = Number(data.items.time);
          this.channelId = data.items.channelId || null;
          console.log('this.channelId:' + this.channelId);
          // this.bindTVURL = this.sanitizer.bypassSecurityTrustResourceUrl('https://lcx247.live/tvstream.html?chanel=' + this.channelId);
          if (!this.bindTVURL) {
            // this.bindTVURL = this.sanitizer.bypassSecurityTrustResourceUrl('https://lcx247.live/tvstreamlcx.php?match_id=' + this.eventId + '&iframe=0');
            //this.bindTVURL = this.sanitizer.bypassSecurityTrustResourceUrl('https://directlive88.com/directstreaming.php?chid=' + this.channelId);
            //this.getClientIPV4()
            this.bindTVURL = this.sanitizer.bypassSecurityTrustResourceUrl('https://wbx999.com/wkt/tv.php?eventId=' + this.eventId);
          }
          this.clientIp = data.items.clientIp || null;
          if (this.marketArr.length === 0) { // INIT MARKET ARRAY
            this.marketArr = data.marketIdsArr;
            this.isFirstLoad = false;
          } else if (this.marketArr.length !== data.marketIdsArr.length) { // CHECK DIFF. OF CURRANT AND OLD ARRAY
            this.marketArr = data.marketIdsArr;
            this.isFirstLoad = false;
            // clearInterval(this.interval300); // API CALLBACK INTERVAL CLEAR
          } else if (this.marketArr.length === data.marketIdsArr.length && data.items.ballbyball) {
            this.marketArr = data.marketIdsArr;
            this.isFirstLoad = true;
          }
          if (!this.isFirstLoad && this.marketArr.length) { // LOAD FIRST TIME ODDS FUNCTIONS
            //this.isFirstLoad = true;
            this.getOdds();
          }
          if (!this.isFirstCheckScore && this.matchData.isScore) { // CHECK FIRST TIME SCORE FLAG ON
            this.isScoreBoard = true;
            this.isFirstCheckScore = 1;
          }
          if (this.onUpdate === undefined && res.updatedOn !== null) {  // SET GAMEOVET TIMES
            this.onUpdate = res.updatedOn;
          } else if (this.onUpdate !== null && this.onUpdate !== res.updatedOn) { // CHECK IF GAMEOVER TIME CHANGE OR NOT
            this.onUpdate = res.updatedOn;
          }

          this.clearSesssionBind();
          this.changedRef.detectChanges(); // VIEW UPDATE
        } catch (e) {
          console.log(e, 'e')
        }
      }
      else if (data == null) {

        this.isFirstLoad = true;
      } else {  // AFTER GAME OVER  TO RECALL OPEN EVENT
        this.intervaleCase = 2;
        this.clearSesssionBind();
        this.eventMsg = res.msg;
        this.eventTitle = '';
        this.matchData = [];
        this.marketArr = [];
      }
      if (!this.interval1000) {
        this.interval1000 = setTimeout(() => {
          this.getEventDetail();
          this.getScoreboard();
        }, +this.eventDetailTiming || 7000);
      }
    }, (error) => {
      this.clearSesssionBind();
      if (!this.interval1000) { // API CALL TO GET ERROR OR FAIL API CALL
        this.interval1000 = setTimeout(() => {
          this.getEventDetail();
          this.getScoreboard();
        }, +this.eventDetailTiming || 7000);
      }
      if (!this.loaderShow) {
        //this.loaderShow = true;
        //this.spinner.hide();
      }
    });
  }

  checkWidth(width: number) {
    this.isMobile = width <= 600;
    //console.log('this.isMobile:' + this.isMobile);
  }

  /*@HostListener('window:resize', ['$event'])
  onResize(event:any) {
    this.checkWidth(event.target.innerWidth);
  }*/
  getOdds() {
    this.service.getOddsData(this.marketArr).subscribe((resData) => {
      try {
        //console.log('Inside getOdds value of this.oddsData:' + JSON.stringify(resData.data));  
        const data = resData.data;
        //console.log('Inside getOdds value of this.oddsData:' + JSON.stringify(data ));
        this.oddsData = data.items;
        this.isFirstLoad = true;
        //console.log(this.oddsData, 'this.oddsData')
        if (this.matchData && this.matchData.fancy2 && this.matchData.fancy2.length) {
          this.matchData.fancy2.forEach((obj: any) => {
            if (!obj.oddsData) {
              obj.oddsData = {}
            }
            let fancy2OddObj = this.oddsData.fancy2.filter((odds: any) => odds.market_id === obj.marketId)?.[0]
            obj.oddsData.suspended = fancy2OddObj?.suspended;
            obj.oddsData.no_rate = fancy2OddObj?.no_rate || '0';
            obj.oddsData.yes_rate = fancy2OddObj?.yes_rate || '0';
            obj.oddsData.ball_running = fancy2OddObj?.ball_running;
            obj.oddsData.no = fancy2OddObj?.no || '0';
            obj.oddsData.yes = fancy2OddObj?.yes || '0';
          })
        }
        if (this.matchData && this.matchData.fancy3 && this.matchData.fancy3.length) {
          this.matchData.fancy3.forEach((obj: any) => {
            if (!obj.oddsData) {
              obj.oddsData = {}
            }
            let fancy2OddObj = this.oddsData.fancy3.filter((odds: any) => odds.market_id === obj.marketId)?.[0]
            obj.oddsData.suspended = fancy2OddObj?.suspended;
            obj.oddsData.no_rate = fancy2OddObj?.no_rate || '0';
            obj.oddsData.yes_rate = fancy2OddObj?.yes_rate || '0';
            obj.oddsData.ball_running = fancy2OddObj?.ball_running;
            obj.oddsData.lay = fancy2OddObj?.lay || '0';
            obj.oddsData.back = fancy2OddObj?.back || '0';
          })
        }
        if (this.matchData && this.matchData.oddeven && this.matchData.oddeven.length) {
          this.matchData.oddeven.forEach((obj: any) => {
            if (!obj.oddsData) {
              obj.oddsData = {}
            }
            let fancy2OddObj = this.oddsData.oddeven.filter((odds: any) => odds.market_id === obj.marketId)?.[0]
            obj.oddsData.suspended = fancy2OddObj?.suspended;
            obj.oddsData.no_rate = fancy2OddObj?.no_rate || '0';
            obj.oddsData.yes_rate = fancy2OddObj?.yes_rate || '0';
            obj.oddsData.ball_running = fancy2OddObj?.ball_running;
            obj.oddsData.odd = fancy2OddObj?.odd || '0';
            obj.oddsData.even = fancy2OddObj?.even || '0';
          })
        }
        if (this.matchData && this.matchData.ballbyball && this.matchData.ballbyball.length) {
          this.matchData.ballbyball.forEach((obj: any) => {
            if (!obj.oddsData) {
              obj.oddsData = {}
            }
            let fancy2OddObj = this.oddsData.ballbyball.filter((odds: any) => odds.market_id === obj.marketId)?.[0]
            obj.oddsData.suspended = fancy2OddObj?.suspended;
            obj.oddsData.no_rate = fancy2OddObj?.no_rate || '0';
            obj.oddsData.yes_rate = fancy2OddObj?.yes_rate || '0';
            obj.oddsData.ball_running = fancy2OddObj?.ball_running;
            obj.oddsData.no = fancy2OddObj?.no || '0';
            obj.oddsData.yes = fancy2OddObj?.yes || '0';
          })
        }
        //console.log(this.matchData,'this.matchData1')


        this.annimationClass = '';
        if (!this.interval300) { // && this.isScreenActive CHECK COLSE PAGE TO STOP CALLS
          this.interval300 = setInterval(() => {
            if (this.marketArr.length) { // CHECK IS MARKET DATA IS VALID
              this.oddsDataOld = this.oddsData;
              if (this.matchData && this.matchData.fancy2 && this.matchData.fancy2.length) {
                this.matchData.fancy2.forEach((obj: any) => {
                  obj.oddsDataOld = this.oddsData.fancy2.filter((odds: any) => odds.market_id === obj.marketId)[0]
                })
              }
              if (this.matchData && this.matchData.fancy3 && this.matchData.fancy3.length) {
                this.matchData.fancy3.forEach((obj: any) => {
                  obj.oddsDataOld = this.oddsData.fancy3.filter((odds: any) => odds.market_id === obj.marketId)[0]
                })
              }
              if (this.matchData && this.matchData.ballbyball && this.matchData.ballbyball.length) {
                this.matchData.ballbyball.forEach((obj: any) => {
                  obj.oddsDataOld = this.oddsData.ballbyball.filter((odds: any) => odds.market_id === obj.marketId)[0]
                })
              }
              if (this.matchData && this.matchData.oddeven && this.matchData.oddeven.length) {
                this.matchData.oddeven.forEach((obj: any) => {
                  obj.oddsDataOld = this.oddsData.oddeven.filter((odds: any) => odds.market_id === obj.marketId)[0]
                })
              }
              this.getOdds();
            } else {
              this.isFirstLoad = false;
            }
          }, +this.oddsTiming || 400); //
        }
        if (!this.loaderShow) { // INIT LOADER STOP
          //this.loaderShow = true;
          //this.spinner.hide();
        }
      } catch (e) { // HANDEAL TO ANY KIND OF ERROR ON CODE
        console.log('Inside catch of detail component ');
      }
    },
      (error) => {
        if (!this.interval300) {
          this.interval300 = setInterval(() => {
            if (this.marketArr.length) {
              this.oddsDataOld = this.oddsData;
              if (this.matchData && this.matchData.fancy2 && this.matchData.fancy2.length) {
                this.matchData.fancy2.forEach((obj: any) => {
                  obj.oddsDataOld = this.oddsData.fancy2.filter((odds: any) => odds.market_id === obj.marketId)[0]
                })
              }
              if (this.matchData && this.matchData.fancy3 && this.matchData.fancy3.length) {
                this.matchData.fancy3.forEach((obj: any) => {
                  obj.oddsDataOld = this.oddsData.fancy3.filter((odds: any) => odds.market_id === obj.marketId)[0]
                })
              }
              if (this.matchData && this.matchData.oddeven && this.matchData.oddeven.length) {
                this.matchData.oddeven.forEach((obj: any) => {
                  obj.oddsDataOld = this.oddsData.oddeven.filter((odds: any) => odds.market_id === obj.marketId)[0]
                })
              }
              if (this.matchData && this.matchData.ballbyball && this.matchData.ballbyball.length) {
                this.matchData.ballbyball.forEach((obj: any) => {
                  obj.oddsDataOld = this.oddsData.ballbyball.filter((odds: any) => odds.market_id === obj.marketId)[0]
                })
              }
              this.getOdds();
            } else {
              this.isFirstLoad = false;
            }
          }, +this.oddsTiming || 200); //
        }
        if (!this.loaderShow) {
          //this.loaderShow = true;
          //this.spinner.hide();
        }
      });
  }
  clearSesssionBind() { // CHECK ANY SESSION COLSE TO CLEAR DATA
    if (this.matchData === undefined) {
      return;
    }
    let checkNoSS = false;
    if (this.matchData && this.matchData.sport_id === undefined && !this.matchData.length) {
      //this.spinner.hide();
      return;
    }
    if (this.intervaleCase === 1) {
      if (this.matchData.match_odd === null) {
        checkNoSS = true;
      }
      if (this.matchData.tied_match === null) {
        checkNoSS = true;
      }
      if (this.matchData.completed_match === null) {
        checkNoSS = true;
      }
      if (this.matchData.winner === null) {
        checkNoSS = true;
      }
      if (this.matchData.goal === null) {
        checkNoSS = true;
      }
      if (this.matchData.bookmaker === null) {
        checkNoSS = true;
      }
      if (this.matchData.virtual_cricket === null) {
        checkNoSS = true;
      }
      if (this.matchData.fancy === null) {
        checkNoSS = true;
      }
      if (this.matchData.fancy2 === null) {
        checkNoSS = true;
      }
      if (this.matchData.fancy3 === null) {
        checkNoSS = true;
      }
      if (this.matchData.khado === null) {
        checkNoSS = true;
      }
      if (this.matchData.ballbyball === null) {
        checkNoSS = true;
      }
      if (this.matchData.oddeven === null) {
        checkNoSS = true;
      }
      if (this.matchData.meter === null) {
        checkNoSS = true;
      }

      if (checkNoSS && !this.isBetloaderShow) {
        //this.spinner.hide();
      }
    }
  }

  ngOnDestroy(): void {
    this.isDestroy = true;
    this.matchData = [];
    this.marketArr = [];
    this.oddsData = [];
    if (this.interval1000) {
      clearTimeout(this.interval1000)
    }
    if (this.interval300) {
      clearInterval(this.interval300);
    }
    this.commonService.eventId.emit('');
    this.commonService.betslist.emit('');
    this.commonService.localCommantry.emit('');
    if (this.navigationSubscription) {
      this.navigationSubscription.unsubscribe();
    }
  }

  openBetPlace(matchObj: any, index: number, price: number, type: string) {
    if (!window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.router.navigate(['/login']);
      return;
    }
    this.matchOddBetPrice = this.defaultStakePrice && this.defaultStakePrice > 0 ? this.defaultStakePrice : '';
    this.matchOddIndex = index;
    this.tokenGenerate();
    this.betData = {
      bet_type: type,
      event_id: matchObj.eventId,
      eventname: this.matchData.title,
      m_type: matchObj?.mType,
      market_id: matchObj?.marketId,
      market_name: "match odds",
      price: +price,
      rate: price,
      runner: matchObj.runnerName,
      sec_id: matchObj.selectionId,
      slug: matchObj.slug,
      sport_id: matchObj.sportId
    }
    this.matchOddPrice = price;
    this.calculateCurrentProfitLoss();
  }

  openTiedBetPlace(matchObj: any, index: number, price: number, type: string) {
    if (!window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.router.navigate(['/login']);
      return;
    }
    this.matchTiedBetPrice = this.defaultStakePrice && this.defaultStakePrice > 0 ? this.defaultStakePrice : '';
    this.matchTiedIndex = index;
    this.tokenGenerate();
    this.betData = {
      bet_type: type,
      event_id: matchObj.eventId,
      eventname: this.matchData.title,
      m_type: matchObj?.mType,
      market_id: matchObj?.marketId,
      market_name: "match tieds",
      price: +price,
      rate: price,
      runner: matchObj.runners[index].runnerName,
      sec_id: matchObj.runners[index].selectionId,
      slug: matchObj.slug,
      sport_id: matchObj.sportId
    }
    this.matchTiedPrice = price;
    this.calculateMatchTiedProfitLoss();
  }

  openWinnerBetPlace(matchObj: any, index: number, price: number, type: string) {
    if (!window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.router.navigate(['/login']);
      return;
    }
    this.matchTiedBetPrice = this.defaultStakePrice && this.defaultStakePrice > 0 ? this.defaultStakePrice : '';
    this.matchTiedIndex = index;
    console.log('this.matchTiedIndex' + this.matchTiedIndex);
    this.tokenGenerate();
    this.betData = {
      bet_type: type,
      event_id: matchObj.eventId,
      eventname: this.matchData.title,
      m_type: matchObj?.mType,
      market_id: matchObj?.marketId,
      market_name: "Winner",
      price: +price,
      rate: price,
      runner: matchObj.runners[index].runnerName,
      sec_id: matchObj.runners[index].selectionId,
      slug: matchObj.slug,
      sport_id: matchObj.sportId
    }
    this.matchTiedPrice = price;
    this.calculateMatchTiedProfitLoss();
  }

  openBookMakerBetPlace(matchObj: any, index: number, price: number, type: string, bookMarketIndex: number) {
    if (!window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.router.navigate(['/login']);
      return;
    }
    matchObj.bookmakerBetPrice = this.defaultStakePrice && this.defaultStakePrice > 0 ? this.defaultStakePrice : '';
    this.bookIndex = index;
    this.bookMarketIndex = bookMarketIndex;
    matchObj.showBetPlace = true;
    this.tokenGenerate();
    matchObj.bookBetData = {
      bet_type: type,
      event_id: matchObj.eventId,
      eventname: this.matchData.title,
      m_type: matchObj?.mType,
      market_id: matchObj?.marketId,
      market_name: this.oddsData?.bookmaker?.[this.bookIndex]?.title,
      price: +price,
      rate: price,
      runner: matchObj.runner,
      sec_id: matchObj.sec_id,
      slug: matchObj.slug,
      sport_id: matchObj.sportId
    }
    matchObj.bookmakerPrice = price;
    this.calculateBookCurrentProfitLoss(matchObj);
  }
  openFancy3BetPlace(matchObj: any, index: number, price: number, type: string) {
    if (!window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.router.navigate(['/login']);
      return;
    }
    this.fancy3BetPrice = this.defaultStakePrice && this.defaultStakePrice > 0 ? this.defaultStakePrice : '';
    this.fancy3DataIndex = index;
    this.tokenGenerate();
    this.fancy3BetData = {
      bet_type: type,
      event_id: matchObj.eventId,
      eventname: this.matchData.title,
      m_type: matchObj?.mType,
      market_id: matchObj?.marketId,
      market_name: matchObj?.title,
      price: +price,
      rate: type === 'lay' ? matchObj?.oddsData?.lay : matchObj?.oddsData?.back,
      runner: matchObj.runner || matchObj?.title,
      sec_id: matchObj.sec_id || matchObj?.marketId,
      slug: matchObj.slug,
      sport_id: matchObj.sportId
    }
    this.fancy3Price = price;
  }
  openFancyBetPlace(matchObj: any, index: number, price: number, type: string) {
    if (!window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.router.navigate(['/login']);
      return;
    }
    this.fancyBetPrice = this.defaultStakePrice && this.defaultStakePrice > 0 ? this.defaultStakePrice : '';
    this.fancyDataIndex = index;
    this.tokenGenerate();
    this.fancyBetData = {
      bet_type: type,
      event_id: matchObj.eventId,
      eventname: this.matchData.title,
      m_type: matchObj?.mType,
      market_id: matchObj?.marketId,
      market_name: matchObj?.title,
      price: +price,
      rate: type === 'no' ? matchObj?.oddsData?.no_rate : matchObj?.oddsData?.yes_rate,
      runner: matchObj.runner || matchObj?.title,
      sec_id: matchObj.sec_id || matchObj?.marketId,
      slug: matchObj.slug,
      sport_id: matchObj.sportId
    }
    this.fancyPrice = price;
  }
  openBallByBallBetPlace(matchObj: any, index: number, price: number, type: string) {
    if (!window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.router.navigate(['/login']);
      return;
    }
    this.ballByBallBetPrice = this.defaultStakePrice && this.defaultStakePrice > 0 ? this.defaultStakePrice : '';
    this.ballByBallDataIndex = index;
    this.tokenGenerate();
    this.ballByBallBetData = {
      bet_type: type,
      event_id: matchObj.eventId,
      eventname: this.matchData.title,
      m_type: matchObj?.mType,
      market_id: matchObj?.marketId,
      market_name: matchObj?.title,
      price: +price,
      rate: type === 'no' ? matchObj?.oddsData?.no_rate : matchObj?.oddsData?.yes_rate,
      runner: matchObj.runner || matchObj?.title,
      sec_id: matchObj.sec_id || matchObj?.marketId,
      slug: matchObj.slug,
      sport_id: matchObj.sportId
    }
    this.ballByBallPrice = price;
  }
  openOddEvenPlace(matchObj: any, index: number, price: number, type: string) {
    if (!window.localStorage.getItem('ROYALTOKEN_KEY')) {
      this.router.navigate(['/login']);
      return;
    }
    this.oddEvenPrice = this.defaultStakePrice && this.defaultStakePrice > 0 ? this.defaultStakePrice : '';
    this.oddEvenIndex = index;
    this.tokenGenerate();
    this.oddEvenBetData = {
      bet_type: type === 'odd' ? 'back' : 'lay',
      event_id: matchObj.eventId,
      eventname: this.matchData.title,
      m_type: matchObj?.mType,
      market_id: matchObj?.marketId,
      market_name: matchObj?.title,
      price: +price,
      rate: type === 'odd' ? matchObj?.oddsData?.odd : matchObj?.oddsData?.even,
      runner: matchObj.runner || matchObj?.title,
      sec_id: matchObj.sec_id || matchObj?.marketId,
      slug: matchObj.slug,
      sport_id: matchObj.sportId
    }
    this.oddevenPrice = price;
  }
  changeMulti(){
    console.log('this.matchData?.isFavorite:' + this.isFavorite);
    if(this.isFavorite == 0){
      console.log('this.matchData?.isFavorite:' + this.isFavorite);
      this.service.addFavorite(this.eventId).subscribe((res) => {
           if(res.status===1){
               this.isFavorite=1;
           }
      });
    }
    else{
      this.service.removeFavorite(this.eventId).subscribe((res) => {
        if(res.status===1){
          this.isFavorite=0;
      }
      });
    }
    
    

  }
  tokenGenerate() {
    this.betServie.getBetToken().subscribe((response: any) => {
      if (response.status === 1) {
        this.csrfToken = response.token;
      } else {
        this.csrfToken = '0';
      }
    }, (error: any) => {
      // this.alert.error('Some thing wrong..!!');
      this.alertData.message = 'Some thing wrong..!!';
      this.alertData.type = 'error';
      setTimeout(() => {
        this.alertData = {}
      }, 5000);
    });
  }
  subtractMatchOddPrice() {
    this.matchOddPrice = (+this.matchOddPrice - 0.01)
    this.matchOddPrice = (Math.round((this.matchOddPrice) * 100) / 100).toFixed(2);
  }

  addMatchOddPrice() {
    this.matchOddPrice = (+this.matchOddPrice + 0.01)
    this.matchOddPrice = (Math.round((this.matchOddPrice) * 100) / 100).toFixed(2);
  }

  subtractMatchTiedPrice() {
    this.matchTiedPrice = (+this.matchTiedPrice - 0.01)
    this.matchTiedPrice = (Math.round((this.matchTiedPrice) * 100) / 100).toFixed(2);
  }

  addMatchTiedPrice() {
    this.matchTiedPrice = (+this.matchTiedPrice + 0.01)
    this.matchTiedPrice = (Math.round((this.matchTiedPrice) * 100) / 100).toFixed(2);
  }

  subtractBookMakerPrice(bookmakerData: any) {
    bookmakerData.bookmakerPrice = (+bookmakerData.bookmakerPrice - 0.01)
    bookmakerData.bookmakerPrice = (Math.round((bookmakerData.bookmakerPrice) * 100) / 100).toFixed(2);
  }

  addBookMakerPrice(bookmakerData: any) {
    bookmakerData.bookmakerPrice = (+bookmakerData.bookmakerPrice + 0.01)
    bookmakerData.bookmakerPrice = (Math.round((bookmakerData.bookmakerPrice) * 100) / 100).toFixed(2);
  }

  subtractFancyPrice() {
    this.fancyPrice = (+this.fancyPrice - 0.01)
    this.fancyPrice = (Math.round((this.fancyPrice) * 100) / 100).toFixed(2);
  }

  addFancyPrice() {
    this.fancyPrice = (+this.fancyPrice + 0.01)
    this.fancyPrice = (Math.round((this.fancyPrice) * 100) / 100).toFixed(2);
  }
  subtractFancy3Price() {
    this.fancy3Price = (+this.fancy3Price - 0.01)
    this.fancy3Price = (Math.round((this.fancy3Price) * 100) / 100).toFixed(2);
  }

  addFancy3Price() {
    this.fancy3Price = (+this.fancy3Price + 0.01)
    this.fancy3Price = (Math.round((this.fancy3Price) * 100) / 100).toFixed(2);
  }
  subtractBallByBallPrice() {
    this.ballByBallPrice = (+this.ballByBallPrice - 0.01)
    this.ballByBallPrice = (Math.round((this.ballByBallPrice) * 100) / 100).toFixed(2);
  }

  addBallByBallPrice() {
    this.ballByBallPrice = (+this.ballByBallPrice + 0.01)
    this.ballByBallPrice = (Math.round((this.ballByBallPrice) * 100) / 100).toFixed(2);
  }
  subtractOddEvenPrice() {
    this.oddevenPrice = (+this.oddevenPrice - 0.01)
    this.oddevenPrice = (Math.round((this.oddevenPrice) * 100) / 100).toFixed(2);
  }

  addOddEvenPrice() {
    this.oddevenPrice = (+this.oddevenPrice + 0.01)
    this.oddevenPrice = (Math.round((this.oddevenPrice) * 100) / 100).toFixed(2);
  }

  setMatchOddBetPrice(value: number) {
    this.matchOddBetPrice = value
  }

  removeMatchOddChar() {
    this.matchOddBetPrice = this.matchOddBetPrice.toString().slice(0, -1);
  }

  removeMatchTiedChar() {
    this.matchTiedBetPrice = this.matchTiedBetPrice.toString().slice(0, -1);
  }

  removeBookMakerChar(bookmakerData: any) {
    bookmakerData.bookmakerBetPrice = bookmakerData.bookmakerBetPrice.toString().slice(0, -1);
  }

  removeFancyChar() {
    this.fancyBetPrice = this.fancyBetPrice.toString().slice(0, -1);
  }
  removeFancy3Char() {
    this.fancy3BetPrice = this.fancy3BetPrice.toString().slice(0, -1);
  }
  removeBallByBallChar() {
    this.ballByBallBetPrice = this.ballByBallBetPrice.toString().slice(0, -1);
  }

  removeOddEvenChar() {
    this.oddEvenPrice = this.oddEvenPrice.toString().slice(0, -1);
  }

  matchOddPlaceBet() {
    if (+this.matchOddBetPrice) {
      this.betData.size = this.matchOddBetPrice;
      this.betData.price = this.matchOddPrice;
      this.betData.csrf_token = this.csrfToken;
      this.calculateProfit();
    }
  }

  matchTiedPlaceBet() {
    if (+this.matchTiedBetPrice) {
      this.showMatchTiedLoader = true;
      this.betData.size = this.matchTiedBetPrice;
      this.betData.price = this.matchTiedPrice;
      this.betData.csrf_token = this.csrfToken;
      this.calculateMatchTiedProfit();
    }
  }

  matchWinnerPlaceBet() {
    if (+this.matchTiedBetPrice) {
      this.showMatchTiedLoader = true;
      this.betData.size = this.matchTiedBetPrice;
      this.betData.price = this.matchTiedPrice;
      this.betData.csrf_token = this.csrfToken;
      this.calculateMatchTiedProfit();
    }
  }

  bookmakerPlaceBet(bookmakerData: any) {
    if (+bookmakerData.bookmakerBetPrice) {
      this.showBookLoader = true;
      bookmakerData.bookBetData.size = bookmakerData.bookmakerBetPrice;
      bookmakerData.bookBetData.price = bookmakerData.bookmakerPrice;
      bookmakerData.bookBetData.csrf_token = this.csrfToken;
      this.calculateBookMakerProfit(bookmakerData);
      let data0: any;
      data0 = this.auth.stringEncryption(bookmakerData.bookBetData)
      const data = { 'id': data0 };
      this.betServie.betPlace(data).subscribe((response: any) => {
        // this.isBetPlace = true; // BET SUBMIT BUTTON ON
        this.commonService.setBetStatus(3); // CLOSE LOADER
        if (response.status === 1) {
          if (response.data) {
            bookmakerData.showBetPlace = false;
            this.broadcastService.broadcast('placeBet', true);
            this.getProfitLoss();
            this.getEventDetail();
            this.getBetList();
            this.bookIndex = -1;
            this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = 0;
            this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = 0;
            this.bookMarketIndex = -1;
            this.showBookLoader = false;
            // this.alert.success(response.message);
            this.alertData.message = response.message;
            this.alertData.type = 'success';
            setTimeout(() => {
              this.alertData = {}
            }, 5000);
            this.commonService.setBalanceChange(response.data.balance.balance);
            this.commonService.setExposeChange(response.data.balance.expose);
          } else {
            // this.alert.error(response.message);
            this.alertData.message = response.message;
            this.alertData.type = 'error';
            setTimeout(() => {
              this.alertData = {}
            }, 5000);
            this.showBookLoader = false;
          }
        }
        if (response.status === 0) {
          this.showBookLoader = false;
          // this.alert.error(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'error';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          if (response.data) {
            this.commonService.setBalanceChange(response.data.balance.balance);
            this.commonService.setExposeChange(response.data.balance.expose);
          }
        }

        // this.afterBetComplatedToClearVar(); // CLEAR VARIABLES RELATED ON BETS
      }, (error) => {
        this.commonService.setBetStatus(3); // ON ERROR CATCH TO BE CLOSE LOADER
        // this.alert.error('Some thing wrong..!!');
        this.alertData.message = 'Some thing wrong..!!';
        this.alertData.type = 'error';
        setTimeout(() => {
          this.alertData = {}
        }, 5000);
        this.showBookLoader = false;
        // this.isBetPlace = true; // BET SUBMIT BUTTON ON
      });
    }
  }

  fancyPlaceBet() {
    this.showFancyLoader = true;
    if (+this.fancyBetPrice) {
      this.fancyBetData.size = this.fancyBetPrice;
      this.fancyBetData.price = this.fancyPrice;
      this.fancyBetData.csrf_token = this.csrfToken;
      this.calculateFancyProfit();
      this.showConfirmFancyBet = true;
      this.confirmFancyBet();
    } else {
      this.showFancyLoader = false;
    }
  }

  fancy3PlaceBet() {
    this.showFancy3Loader = true;
    if (+this.fancy3BetPrice) {
      this.fancy3BetData.size = this.fancy3BetPrice;
      this.fancy3BetData.price = this.fancy3Price;
      this.fancy3BetData.csrf_token = this.csrfToken;
      this.calculateFancy3Profit();
      this.showConfirmFancyBet = true;
      this.confirmFancy3Bet();
    } else {
      this.showFancy3Loader = false;
    }
  }
  ballByBallPlaceBet() {
    this.showBallByBallLoader = true;
    if (+this.ballByBallBetPrice) {
      this.ballByBallBetData.size = this.ballByBallBetPrice;
      this.ballByBallBetData.price = this.ballByBallPrice;
      this.ballByBallBetData.csrf_token = this.csrfToken;
      this.calculateBallByBallProfit();
      this.showConfirmFancyBet = true;
      this.confirmBallByBallBet();
    } else {
      this.showFancy3Loader = false;
    }
  }

  oddEvenPlaceBet() {
    this.showOddEvenLoader = true;
    if (+this.oddEvenPrice) {
      this.oddEvenBetData.size = this.oddEvenPrice;
      this.oddEvenBetData.price = this.oddevenPrice;
      this.oddEvenBetData.csrf_token = this.csrfToken;
      this.calculateOddEvenProfit();
      this.showConfirmFancyBet = true;
      this.confirmOddEvenBet();
    } else {
      this.showOddEvenLoader = false;
    }
  }

  confirmBet() {

    // const data0 = this.auth.stringEncryption(this.betData);
    console.log(this.betData, 'this.betData')
    let data0: any;
    this.showMatchOddLoader = true;
    console.log('Inside confirmBet this.betData:' + JSON.stringify(this.betData));
    data0 = this.auth.stringEncryption(this.betData);
    this.showConfirmBet = false;
    const data = { 'id': data0 };
    this.betServie.betPlace(data).subscribe((response: any) => {
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
      this.commonService.setBetStatus(3); // CLOSE LOADER
      if (response.status === 1) {
        if (response.data) {
          console.log('Inside showMatchOddLoader if condition:');
          this.broadcastService.broadcast('placeBet', true);
          this.getProfitLoss();
          this.getEventDetail();
          this.getBetList();
          if (this.showMatchOddLoader) {
            console.log('Inside showMatchOddLoader if condition:');
            this.matchOddIndex = -1;
            this.matchOddWin = null;
            this.matchOddLose = null;
            this.matchOddPL3 = null;
          }
          if (this.showMatchTiedLoader) {
            console.log('Inside showMatchOddLoader if condition:');
            this.matchTiedIndex = -1;
            this.matchTiedWin = null;
            this.matchTiedLose = null;
          }
          if (this.showConfirmBookMakerBet) {
            this.bookIndex = -1;
            this.bookmakerLose = 0;
          }
          if (this.showConfirmFancyBet) {
            this.fancyDataIndex = -1;
          }

          this.showMatchOddLoader = false;
          this.showBookLoader = false;
          this.showFancyLoader = false;
          this.showMatchTiedLoader = false;
          // this.alert.success(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'success';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        } else {
          // this.alert.error(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'error';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.showConfirmBet = false;
          this.showConfirmBookMakerBet = false;
          this.showConfirmFancyBet = false;
          this.showMatchOddLoader = false;
          this.showBookLoader = false;
          this.showFancyLoader = false;
          this.showMatchTiedLoader = false
        }
      }
      if (response.status === 0) {
        this.showConfirmBet = false;
        this.showConfirmBookMakerBet = false;
        this.showConfirmFancyBet = false;
        this.showMatchOddLoader = false;
        this.showBookLoader = false;
        this.showFancyLoader = false;
        this.showMatchTiedLoader = false;
        // this.alert.error(response.message);
        this.alertData.message = response.message;
        this.alertData.type = 'error';
        setTimeout(() => {
          this.alertData = {}
        }, 5000);
        if (response.data) {
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        }
      }

      // this.afterBetComplatedToClearVar(); // CLEAR VARIABLES RELATED ON BETS
    }, (error) => {
      this.showConfirmBet = false;
      this.showConfirmBookMakerBet = false;
      this.showConfirmFancyBet = false;
      this.commonService.setBetStatus(3); // ON ERROR CATCH TO BE CLOSE LOADER
      // this.alert.error('Some thing wrong..!!');
      this.alertData.message = 'Some thing wrong..!!';
      this.alertData.type = 'error';
      setTimeout(() => {
        this.alertData = {}
      }, 5000);
      this.showMatchOddLoader = false;
      this.showBookLoader = false;
      this.showFancyLoader = false;
      this.showMatchTiedLoader = false;
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
    });
  }
  confirmFancyBet() {

    // const data0 = this.auth.stringEncryption(this.betData);
    let data0: any;
    console.log(this.fancyBetData, 'this.fancyBetData')
    data0 = this.auth.stringEncryption(this.fancyBetData)
    const data = { 'id': data0 };
    this.betServie.betPlace(data).subscribe((response: any) => {
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
      this.commonService.setBetStatus(3); // CLOSE LOADER
      if (response.status === 1) {
        if (response.data) {
          this.broadcastService.broadcast('placeBet', true);
          this.getProfitLoss();
          this.getEventDetail();
          this.getBetList();
          if (this.showMatchOddLoader) {
            this.matchOddIndex = -1;
            this.matchOddWin = null;
            this.matchOddLose = null;
            this.matchOddPL3 = null;
          }
          if (this.showConfirmBookMakerBet) {
            this.bookIndex = -1;
            this.bookmakerLose = 0;
          }
          if (this.showConfirmFancyBet) {
            this.fancyDataIndex = -1;
          }

          this.showMatchOddLoader = false;
          this.showBookLoader = false;
          this.showFancyLoader = false;
          // this.alert.success(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'success';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        } else {
          // this.alert.error(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'error';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.showConfirmBet = false;
          this.showConfirmBookMakerBet = false;
          this.showConfirmFancyBet = false;
          this.showMatchOddLoader = false;
          this.showBookLoader = false;
          this.showFancyLoader = false;
        }
      }
      if (response.status === 0) {
        this.showConfirmBet = false;
        this.showConfirmBookMakerBet = false;
        this.showConfirmFancyBet = false;
        this.showMatchOddLoader = false;
        this.showBookLoader = false;
        this.showFancyLoader = false;
        // this.alert.error(response.message);
        this.alertData.message = response.message;
        this.alertData.type = 'error';
        setTimeout(() => {
          this.alertData = {}
        }, 5000);
        if (response.data) {
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        }
      }

      // this.afterBetComplatedToClearVar(); // CLEAR VARIABLES RELATED ON BETS
    }, (error) => {
      this.showConfirmBet = false;
      this.showConfirmBookMakerBet = false;
      this.showConfirmFancyBet = false;
      this.commonService.setBetStatus(3); // ON ERROR CATCH TO BE CLOSE LOADER
      // this.alert.error('Some thing wrong..!!');
      this.alertData.message = 'Some thing wrong..!!';
      this.alertData.type = 'error';
      setTimeout(() => {
        this.alertData = {}
      }, 5000);
      this.showMatchOddLoader = false;
      this.showBookLoader = false;
      this.showFancyLoader = false;
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
    });
  }
  confirmFancy3Bet() {

    // const data0 = this.auth.stringEncryption(this.betData);
    let data0: any;
    console.log(this.fancy3BetData, 'this.fancy3BetData')
    data0 = this.auth.stringEncryption(this.fancy3BetData)
    const data = { 'id': data0 };
    this.betServie.betPlace(data).subscribe((response: any) => {
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
      this.commonService.setBetStatus(3); // CLOSE LOADER
      if (response.status === 1) {
        if (response.data) {
          this.broadcastService.broadcast('placeBet', true);
          this.getProfitLoss();
          this.getEventDetail();
          this.getBetList();
          this.fancy3DataIndex = -1;
          this.showFancy3Loader = false;
          // this.alert.success(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'success';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        } else {
          // this.alert.error(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'error';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.showFancy3Loader = false;
        }
      }
      if (response.status === 0) {
        this.showFancy3Loader = false;
        // this.alert.error(response.message);
        this.alertData.message = response.message;
        this.alertData.type = 'error';
        setTimeout(() => {
          this.alertData = {}
        }, 5000);
        if (response.data) {
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        }
      }

      // this.afterBetComplatedToClearVar(); // CLEAR VARIABLES RELATED ON BETS
    }, (error) => {
      this.commonService.setBetStatus(3); // ON ERROR CATCH TO BE CLOSE LOADER
      // this.alert.error('Some thing wrong..!!');
      this.alertData.message = 'Some thing wrong..!!';
      this.alertData.type = 'error';
      setTimeout(() => {
        this.alertData = {}
      }, 5000);
      this.showFancy3Loader = false;
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
    });
  }
  confirmBallByBallBet() {

    // const data0 = this.auth.stringEncryption(this.betData);
    let data0: any;
    console.log(this.ballByBallBetData, 'this.ballByBallBetData')
    data0 = this.auth.stringEncryption(this.ballByBallBetData)
    const data = { 'id': data0 };
    this.betServie.betPlace(data).subscribe((response: any) => {
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
      this.commonService.setBetStatus(3); // CLOSE LOADER
      if (response.status === 1) {
        if (response.data) {
          this.broadcastService.broadcast('placeBet', true);
          this.getProfitLoss();
          this.getEventDetail();
          this.getBetList();
          this.ballByBallDataIndex = -1;
          this.showBallByBallLoader = false;
          // this.alert.success(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'success';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        } else {
          // this.alert.error(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'error';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.showBallByBallLoader = false;
        }
      }
      if (response.status === 0) {
        this.showBallByBallLoader = false;
        // this.alert.error(response.message);
        this.alertData.message = response.message;
        this.alertData.type = 'error';
        setTimeout(() => {
          this.alertData = {}
        }, 5000);
        if (response.data) {
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        }
      }

      // this.afterBetComplatedToClearVar(); // CLEAR VARIABLES RELATED ON BETS
    }, (error) => {
      this.commonService.setBetStatus(3); // ON ERROR CATCH TO BE CLOSE LOADER
      // this.alert.error('Some thing wrong..!!');
      this.alertData.message = 'Some thing wrong..!!';
      this.alertData.type = 'error';
      setTimeout(() => {
        this.alertData = {}
      }, 5000);
      this.showBallByBallLoader = false;
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
    });
  }
  confirmOddEvenBet() {

    // const data0 = this.auth.stringEncryption(this.betData);
    let data0: any;
    console.log(this.oddEvenBetData, 'this.oddEvenBetData')
    data0 = this.auth.stringEncryption(this.oddEvenBetData)
    const data = { 'id': data0 };
    this.betServie.betPlace(data).subscribe((response: any) => {
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
      this.commonService.setBetStatus(3); // CLOSE LOADER
      if (response.status === 1) {
        if (response.data) {
          this.broadcastService.broadcast('placeBet', true);
          this.getProfitLoss();
          this.getEventDetail();
          this.getBetList();
          this.oddEvenIndex = -1;
          this.showOddEvenLoader = false;
          // this.alert.success(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'success';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        } else {
          // this.alert.error(response.message);
          this.alertData.message = response.message;
          this.alertData.type = 'error';
          setTimeout(() => {
            this.alertData = {}
          }, 5000);
          this.showOddEvenLoader = false;
        }
      }
      if (response.status === 0) {
        this.showOddEvenLoader = false;
        // this.alert.error(response.message);
        this.alertData.message = response.message;
        this.alertData.type = 'error';
        setTimeout(() => {
          this.alertData = {}
        }, 5000);
        if (response.data) {
          this.commonService.setBalanceChange(response.data.balance.balance);
          this.commonService.setExposeChange(response.data.balance.expose);
        }
      }

      // this.afterBetComplatedToClearVar(); // CLEAR VARIABLES RELATED ON BETS
    }, (error) => {
      this.showOddEvenLoader = false;
      this.commonService.setBetStatus(3); // ON ERROR CATCH TO BE CLOSE LOADER
      // this.alert.error('Some thing wrong..!!');
      this.alertData.message = 'Some thing wrong..!!';
      this.alertData.type = 'error';
      setTimeout(() => {
        this.alertData = {}
      }, 5000);
      this.showMatchOddLoader = false;
      this.showBookLoader = false;
      this.showFancyLoader = false;
      // this.isBetPlace = true; // BET SUBMIT BUTTON ON
    });
  }
  calculateBookMakerProfit(bookData: any) {
    if (bookData.bookBetData.bet_type === 'back') {
      let profit = (+bookData.bookBetData.price / 100) * +bookData.bookmakerBetPrice;
      // this.matchOdd2profit = profit.toFixed(2);
      bookData.bookBetData.profit = Math.round(profit);
    } else {
      bookData.bookBetData.profit = +bookData.bookmakerBetPrice;
    }
  }
  calculateFancyProfit() {
    let profit = this.fancyBetData?.bet_type === 'no' ? +this.fancyBetPrice : (+this.fancyBetData.rate / 100) * +this.fancyBetPrice;
    // this.matchOdd2profit = profit.toFixed(2);
    this.fancyBetData.profit = profit.toFixed(2);
  }
  calculateBallByBallProfit() {
    let profit = this.ballByBallBetData?.bet_type === 'no' ? +this.ballByBallBetPrice : (+this.ballByBallBetData.rate / 100) * +this.ballByBallBetPrice;
    // this.matchOdd2profit = profit.toFixed(2);
    this.ballByBallBetData.profit = profit.toFixed(2);
  }
  calculateFancy3Profit() {
    let profit = this.fancy3BetData?.bet_type === 'lay' ? +this.fancy3BetPrice : (+this.fancy3BetData.rate / 100) * +this.fancy3BetPrice;
    // this.matchOdd2profit = profit.toFixed(2);
    this.fancy3BetData.profit = profit.toFixed(2);
  }
  calculateOddEvenProfit() {
    let profit = this.oddEvenBetData?.bet_type === 'back' ? +this.oddEvenPrice : (+this.oddEvenBetData.rate / 100) * +this.oddEvenPrice;
    // this.matchOdd2profit = profit.toFixed(2);
    this.oddEvenBetData.profit = profit.toFixed(2);
  }
  calculateProfit() {
    if (this.betData.bet_type === 'back') {
      let profit = (+this.betData.price - 1) * +this.matchOddBetPrice;
      this.betData.profit = profit.toFixed(2);
    } else {
      this.betData.profit = +this.matchOddBetPrice;
    }
    this.confirmBet()
  }

  calculateMatchTiedProfit() {
    if (this.betData.bet_type === 'back') {
      let profit = (+this.betData.price - 1) * +this.matchTiedBetPrice;
      this.betData.profit = profit.toFixed(2);
    } else {
      this.betData.profit = +this.matchTiedBetPrice;
    }
    this.confirmBet()
  }

  calculateCurrentProfitLoss() {
    if (this.betData.slug === 'football') {
      let profit = (this.betData.price - 1) * +this.matchOddBetPrice;
      let matchOddWin = +(profit.toFixed(2));
      console.log('matchOddWin:' + matchOddWin);
      let matchOddLose = +this.matchOddBetPrice;
      if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex === 1 && this.betData.bet_type === 'back') {
        this.matchOddLose = matchOddWin + +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss;
        this.matchOddWin = matchOddLose + this.profitLossData?.match_odd?.[0]?.profit_loss;
        if (this.betData.slug === 'football') {
          this.matchOddWin = this.profitLossData?.match_odd?.[0]?.profit_loss - matchOddLose;
          this.matchOddPL3 = (this.profitLossData?.match_odd?.[2]?.profit_loss - matchOddLose)
        }
      } else if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex === 2 && this.betData.bet_type === 'back') {
        // this.matchOddLose = matchOddWin + +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss;
        // this.matchOddWin = matchOddLose + this.profitLossData?.match_odd?.[0]?.profit_loss;
        if (this.betData.slug === 'football') {
          this.matchOddWin = this.profitLossData?.match_odd?.[0]?.profit_loss - matchOddLose;
          this.matchOddLose = this.profitLossData?.match_odd?.[1]?.profit_loss - matchOddLose;
          this.matchOddPL3 = (this.profitLossData?.match_odd?.[2]?.profit_loss + matchOddWin)
        }
      } else if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex === 0 && this.betData.bet_type === 'back') {
        this.matchOddWin = (matchOddWin + +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss);
        this.matchOddLose = (this.profitLossData?.match_odd?.[1]?.profit_loss - matchOddLose);
        if (this.betData.slug === 'football') {
          this.matchOddPL3 = (this.profitLossData?.match_odd?.[2]?.profit_loss - matchOddLose)
        }
      } else if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex === 1 && this.betData.bet_type !== 'back') {
        this.matchOddLose = +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss - matchOddWin;
        this.matchOddWin = matchOddLose - (-this.profitLossData?.match_odd?.[this.matchOddIndex - 1]?.profit_loss);
        if (this.betData.slug === 'football') {
          this.matchOddWin = this.profitLossData?.match_odd?.[0]?.profit_loss + matchOddLose;
          this.matchOddPL3 = (this.profitLossData?.match_odd?.[2]?.profit_loss + matchOddLose)
        }
      } else if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex === 0 && this.betData.bet_type !== 'back') {
        this.matchOddWin = -(matchOddWin - +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss);
        this.matchOddLose = (this.profitLossData?.match_odd?.[this.matchOddIndex + 1]?.profit_loss + matchOddLose);
        if (this.betData.slug === 'football') {
          this.matchOddPL3 = (this.profitLossData?.match_odd?.[2]?.profit_loss + matchOddLose)
        }
      } else if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex === 2 && this.betData.bet_type !== 'back') {
        // this.matchOddLose = matchOddWin + +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss;
        // this.matchOddWin = matchOddLose + this.profitLossData?.match_odd?.[0]?.profit_loss;
        if (this.betData.slug === 'football') {
          this.matchOddWin = this.profitLossData?.match_odd?.[0]?.profit_loss + matchOddLose;
          this.matchOddLose = this.profitLossData?.match_odd?.[1]?.profit_loss + matchOddLose;
          this.matchOddPL3 = (this.profitLossData?.match_odd?.[2]?.profit_loss - matchOddWin)
        }
      } else {
        if (this.betData.bet_type === 'back' && this.matchOddIndex === 1) {
          this.matchOddWin = matchOddLose;
          this.matchOddLose = matchOddWin;
        } else if (this.betData.bet_type === 'back' && this.matchOddIndex === 2) {
          this.matchOddPL3 = matchOddWin;
          this.matchOddLose = matchOddLose;
          this.matchOddWin = matchOddLose;
        } else if (this.betData.bet_type === 'lay' && this.matchOddIndex === 2) {
          this.matchOddPL3 = matchOddWin;
          this.matchOddLose = matchOddLose;
          this.matchOddWin = matchOddLose;
        } else {
          this.matchOddWin = matchOddWin;
          this.matchOddLose = matchOddLose;
        }
      }
      this.matchOddWin = +this.matchOddWin.toFixed(2);
      this.matchOddLose = +this.matchOddLose.toFixed(2);
      if (this.betData.slug === 'football' && this.matchOddIndex === 0 && !+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.betData.bet_type === 'back') {
        this.matchOddLose = -matchOddLose;
        this.matchOddPL3 = -matchOddLose;
      } else if (this.betData.slug === 'football' && this.matchOddIndex === 0 && !+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.betData.bet_type !== 'back') {
        this.matchOddWin = -this.matchOddWin;
        this.matchOddLose = matchOddLose;
        this.matchOddPL3 = matchOddLose;
      } else if (this.betData.slug === 'football' && this.matchOddIndex === 1 && !+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.betData.bet_type === 'back') {
        this.matchOddPL3 = -this.matchOddWin;
        this.matchOddWin = -this.matchOddWin;
      } else if (this.betData.slug === 'football' && this.matchOddIndex === 1 && !+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.betData.bet_type !== 'back') {
        this.matchOddWin = +matchOddLose.toFixed(2);
        this.matchOddLose = -(+matchOddWin.toFixed(2));
        this.matchOddPL3 = +matchOddLose.toFixed(2);
      } else if (this.betData.slug === 'football' && this.matchOddIndex === 2 && this.betData.bet_type === 'back' && !+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss) {
        this.matchOddPL3 = +this.matchOddPL3.toFixed(2);
        this.matchOddWin = -this.matchOddWin;
        this.matchOddLose = -this.matchOddLose;
      } else if (this.betData.slug === 'football' && this.matchOddIndex === 2 && this.betData.bet_type === 'lay' && !+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss) {
        this.matchOddPL3 = -this.matchOddPL3.toFixed(2);
        this.matchOddWin = +this.matchOddWin.toFixed(2);
        this.matchOddLose = +this.matchOddLose.toFixed(2);
      }
    } else {
      let profit = (this.betData.price - 1) * +this.matchOddBetPrice;
      let matchOddWin = +(profit.toFixed(2));
      console.log('this.betData.price:' + this.betData.price);
      console.log('this.matchOddBetPrice:' + this.matchOddBetPrice);
      console.log('matchOddWin:' + matchOddWin);
      let matchOddLose = +this.matchOddBetPrice;
      if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex > 0 && this.betData.bet_type === 'back') {
        this.matchOddLose = matchOddWin + +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss;
        this.matchOddWin = -(this.profitLossData?.match_odd?.[this.matchOddIndex - 1]?.profit_loss - matchOddLose);
      } else if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex === 0 && this.betData.bet_type === 'back') {
        this.matchOddWin = (matchOddWin + +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss);
        this.matchOddLose = -(this.profitLossData?.match_odd?.[this.matchOddIndex + 1]?.profit_loss - matchOddLose);
      } else if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex > 0 && this.betData.bet_type !== 'back') {
        this.matchOddLose = +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss - matchOddWin;
        this.matchOddWin = +this.profitLossData?.match_odd?.[this.matchOddIndex - 1]?.profit_loss + matchOddLose;
      } else if (+this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss && this.matchOddIndex === 0 && this.betData.bet_type !== 'back') {
        this.matchOddWin = (matchOddWin - +this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss);
        this.matchOddLose = (this.profitLossData?.match_odd?.[this.matchOddIndex + 1]?.profit_loss + matchOddLose);
      } else {
        if (this.betData.bet_type === 'back' && this.matchOddIndex > 0) {
          this.matchOddWin = matchOddLose;
          this.matchOddLose = matchOddWin;
        } else {
          this.matchOddWin = matchOddWin;
          this.matchOddLose = matchOddLose;
        }
      }
      this.matchOddWin = +this.matchOddWin.toFixed(2);
      this.matchOddLose = +this.matchOddLose.toFixed(2);
      if (this.matchOddIndex === 0 && this.betData.bet_type === 'back') {
        this.matchOddLose = -this.matchOddLose;
      }
      if (this.matchOddIndex === 0 && this.betData.bet_type !== 'back') {
        this.matchOddWin = -this.matchOddWin;
      }
      if (this.matchOddIndex === 1 && this.betData.bet_type === 'back') {
        this.matchOddWin = -this.matchOddWin;
      }
      if (this.matchOddIndex === 1 && this.betData.bet_type !== 'back' && !this.profitLossData?.match_odd?.[this.matchOddIndex]?.profit_loss) {
        this.matchOddLose = -(+matchOddWin.toFixed(2));
        this.matchOddWin = (+matchOddLose.toFixed(2));
      }
    }
  }

  calculateMatchTiedProfitLoss() {
    let profit = (this.betData.price - 1) * +this.matchTiedBetPrice;
    let matchTiedWin = +(profit.toFixed(2));
    console.log('this.betData.price:' + this.betData.price);
    console.log('this.matchOddBetPrice:' + this.matchTiedBetPrice);
    console.log('matchTiedWin:' + matchTiedWin);
    let matchTiedLose = +this.matchTiedBetPrice;
    if (+this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss && this.matchTiedIndex > 0 && this.betData.bet_type === 'back') {
      this.matchTiedLose = matchTiedWin + +this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss;
      this.matchTiedWin = -(this.profitLossData?.tied_match?.[this.matchTiedIndex - 1]?.profit_loss - matchTiedLose);
    } else if (+this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss && this.matchTiedIndex === 0 && this.betData.bet_type === 'back') {
      this.matchTiedWin = (matchTiedWin + +this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss);
      this.matchTiedLose = -(this.profitLossData?.tied_match?.[this.matchTiedIndex + 1]?.profit_loss - matchTiedLose);
    } else if (+this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss && this.matchTiedIndex > 0 && this.betData.bet_type !== 'back') {
      this.matchTiedLose = +this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss - matchTiedWin;
      this.matchTiedWin = +this.profitLossData?.tied_match?.[this.matchTiedIndex - 1]?.profit_loss + matchTiedLose;
    } else if (+this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss && this.matchTiedIndex === 0 && this.betData.bet_type !== 'back') {
      this.matchTiedWin = (matchTiedWin - +this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss);
      this.matchTiedLose = (this.profitLossData?.tied_match?.[this.matchTiedIndex + 1]?.profit_loss + matchTiedLose);
    } else {
      if (this.betData.bet_type === 'back' && this.matchTiedIndex > 0) {
        this.matchTiedWin = matchTiedLose;
        this.matchTiedLose = matchTiedWin;
      } else {
        this.matchTiedWin = matchTiedWin;
        this.matchTiedLose = matchTiedLose;
      }
    }
    this.matchTiedWin = +this.matchTiedWin.toFixed(2);
    this.matchTiedLose = +this.matchTiedLose.toFixed(2);
    if (this.matchTiedIndex === 0 && this.betData.bet_type === 'back') {
      this.matchTiedLose = -this.matchTiedLose;
    }
    if (this.matchTiedIndex === 0 && this.betData.bet_type !== 'back') {
      this.matchTiedWin = -this.matchTiedWin;
    }
    if (this.matchTiedIndex === 1 && this.betData.bet_type === 'back') {
      this.matchTiedWin = -this.matchTiedWin;
    }
    if (this.matchTiedIndex === 1 && this.betData.bet_type !== 'back' && !this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss) {
      this.matchTiedLose = -(+matchTiedWin.toFixed(2));
      this.matchTiedWin = (+matchTiedLose.toFixed(2));
    }
  }

  calculateWinnerProfitLoss() {
    let profit = (this.betData.price - 1) * +this.matchTiedBetPrice;
    let matchTiedWin = +(profit.toFixed(2));
    console.log('this.betData.price:' + this.betData.price);
    console.log('this.matchOddBetPrice:' + this.matchTiedBetPrice);
    console.log('matchTiedWin:' + matchTiedWin);
    let matchTiedLose = +this.matchTiedBetPrice;
    if (+this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss && this.matchTiedIndex > 0 && this.betData.bet_type === 'back') {
      this.matchTiedLose = matchTiedWin + +this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss;
      this.matchTiedWin = -(this.profitLossData?.tied_match?.[this.matchTiedIndex - 1]?.profit_loss - matchTiedLose);
    } else if (+this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss && this.matchTiedIndex === 0 && this.betData.bet_type === 'back') {
      this.matchTiedWin = (matchTiedWin + +this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss);
      this.matchTiedLose = -(this.profitLossData?.tied_match?.[this.matchTiedIndex + 1]?.profit_loss - matchTiedLose);
    } else if (+this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss && this.matchTiedIndex > 0 && this.betData.bet_type !== 'back') {
      this.matchTiedLose = +this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss - matchTiedWin;
      this.matchTiedWin = +this.profitLossData?.tied_match?.[this.matchTiedIndex - 1]?.profit_loss + matchTiedLose;
    } else if (+this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss && this.matchTiedIndex === 0 && this.betData.bet_type !== 'back') {
      this.matchTiedWin = (matchTiedWin - +this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss);
      this.matchTiedLose = (this.profitLossData?.tied_match?.[this.matchTiedIndex + 1]?.profit_loss + matchTiedLose);
    } else {
      if (this.betData.bet_type === 'back' && this.matchTiedIndex > 0) {
        this.matchTiedWin = matchTiedLose;
        this.matchTiedLose = matchTiedWin;
      } else {
        this.matchTiedWin = matchTiedWin;
        this.matchTiedLose = matchTiedLose;
      }
    }
    this.matchTiedWin = +this.matchTiedWin.toFixed(2);
    this.matchTiedLose = +this.matchTiedLose.toFixed(2);
    if (this.matchTiedIndex === 0 && this.betData.bet_type === 'back') {
      this.matchTiedLose = -this.matchTiedLose;
    }
    if (this.matchTiedIndex === 0 && this.betData.bet_type !== 'back') {
      this.matchTiedWin = -this.matchTiedWin;
    }
    if (this.matchTiedIndex === 1 && this.betData.bet_type === 'back') {
      this.matchTiedWin = -this.matchTiedWin;
    }
    if (this.matchTiedIndex === 1 && this.betData.bet_type !== 'back' && !this.profitLossData?.tied_match?.[this.matchTiedIndex]?.profit_loss) {
      this.matchTiedLose = -(+matchTiedWin.toFixed(2));
      this.matchTiedWin = (+matchTiedLose.toFixed(2));
    }
  }
  calculateBookCurrentProfitLoss(bookData: any) {
    let profit = (+bookData.bookBetData.price / 100) * +bookData.bookmakerBetPrice;
    let bookmakerWin = +(profit.toFixed(2));
    let bookmakerLose = +bookData.bookmakerBetPrice;
    let bookIndex = this.bookIndex + (this.bookMarketIndex * this.matchData.bookmaker.length)
    if (+this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss && this.bookIndex > 0 && bookData.bookBetData.bet_type === 'back') {
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = bookmakerWin + +this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss;
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = this.profitLossData?.bookmaker?.[bookIndex - 1]?.profit_loss - bookmakerLose;
    } else if (+this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss && this.bookIndex === 0 && bookData.bookBetData.bet_type === 'back') {
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = (bookmakerWin + +this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss);
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = (this.profitLossData?.bookmaker?.[bookIndex + 1]?.profit_loss - bookmakerLose);
    } else if (+this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss && this.bookIndex > 0 && bookData.bookBetData.bet_type !== 'back') {
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = +this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss - bookmakerWin;
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = bookmakerLose - (-this.profitLossData?.bookmaker?.[bookIndex - 1]?.profit_loss);
    } else if (+this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss && this.bookIndex === 0 && bookData.bookBetData.bet_type !== 'back') {
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = -(bookmakerWin - +this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss);
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = (this.profitLossData?.bookmaker?.[bookIndex + 1]?.profit_loss + bookmakerLose);
    } else {
      if (bookData.bookBetData.bet_type === 'back' && this.bookIndex > 0) {
        this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = bookmakerLose;
        this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = bookmakerWin;
      } else {
        this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = bookmakerWin;
        this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = bookmakerLose;
      }
    }
    this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = +this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin.toFixed(2);
    this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = +this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose.toFixed(2);
    if (this.bookIndex === 0 && bookData.bookBetData.bet_type === 'back' && !+this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss) {
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = -this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose;
    }
    if (this.bookIndex === 0 && bookData.bookBetData.bet_type !== 'back') {
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = -this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin;
    }
    if (this.bookIndex === 1 && bookData.bookBetData.bet_type === 'back' && !+this.profitLossData?.bookmaker?.[bookIndex]?.profit_loss) {
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = -this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin;
    }
    if (this.bookIndex === 1 && bookData.bookBetData.bet_type !== 'back') {
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerLose = -(+bookmakerWin.toFixed(2));
      this.matchData.bookmaker[this.bookMarketIndex].bookmakerWin = (+bookmakerLose.toFixed(2));
    }
  }

  getProfitLoss() {
    const data = {
      event_id: this.eventId
    };
    this.service.getPLMatchoddANDBookmaker(data).subscribe((res) => {
      const data = this.auth.stringDecryption(res.data);
      if (res.status === 1 && data !== null) {
        this.profitLossData = data;
        console.log(data, 'profitloss')
      }
    });
  }

  openBook(fancyData: any) {
    const data = { event_id: this.eventId, market_id: fancyData.marketId, session_type: fancyData.mType };
    this.service.getBetList(data).subscribe((response: any) => {
      if (response.status === 1) {
        if (!this.isFancy3 && data.session_type !== 'khado' && data.session_type !== 'fancy3' && data.session_type !== 'oddeven') {
          const plData: any = this.fancyBookCal(response.data.betList);
          plData.forEach((item: any) => {
            this.fancy2PL.push(item);
          });
        } else if (!this.isFancy3 && data.session_type === 'khado') {
          const plData: any = this.getProfitLossKhado(response.data.betList);
          plData.forEach((item: any) => {
            this.fancy2PL.push(item);
          });
        } else {
          const plData = this.getProfitLossOtherMarket(response.data.betList);
          this.fancy2PL = plData;
        }
        this.fancyBets = response.data.betList;
        console.log(JSON.stringify(this.fancyBets), + 'this.fancyBets');
        console.log(JSON.stringify(this.fancy2PL), + 'this.fancy2PL')

        this.showBook = true;
      }
      this.isLoadFancyPl = true;
    });
  }

  getSetting() {
    const data = {};
    this.stackPriceArr = [];
    this.auth.getBetOptions(data).subscribe((res) => {
      if (res.status === 1) {
        // this.stackPriceArr = res?.data;
        res?.data.forEach((item: any, index: any) => {
          if (item.default_stake) {
            this.defaultStakePrice = item.bet_option;
          } else {
            this.stackPriceArr.push(item);
          }
        })
        //console.log(res?.data, 'this.stackPriceArr')
      }
    });
  }

  isLogin() {
    return window.localStorage.getItem('ROYALTOKEN_KEY');
  }
}
