
import { ChangeDetectorRef,Component,ViewChild,ElementRef } from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { APIService } from 'src/app/shared/services/api.service';
import {AccountStatementList, AccountStatementObj, AccountStatementBetList, AccountStatementBetObj} from 'src/app/shared/models/account';
import { Router,ActivatedRoute } from '@angular/router';
import {SportList, SportListObj} from 'src/app/shared//models/dashboard';


@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent {
  
  public cList: any[];
  public operatorId: number;
  public downloadTag: string;
  public downloadtag: string;
  public sportname: string;
  public sList: SportList[] = [];
  slides = [
    {img: "http://placehold.it/350x150/000000"},
    {img: "http://placehold.it/350x150/111111"},
    {img: "http://placehold.it/350x100/333333"},
    {img: "http://placehold.it/350x150/666666"}
  ];
  // slideConfig = {"slidesToShow": 3, "slidesToScroll": 3};
  slideConfig = {
    slidesToShow: 1,
    infinite: true,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  }
  chpolicy = 'none';
  public FbUrl: string;
  public whUrl: string;
  public infoEmail: string;
  public inplayList: any;
  public inplayListTmp: any;
  public isNoData: number = 0;
  chgtc = 'none';
  chrar = 'none';
  chkyc = 'none';
  chrg = 'none';
  chau = 'none';
  chSkyUnP1 = 'none';
  chSkyUnP = 'none';
  showloader:boolean=false;

  constructor(private cdr: ChangeDetectorRef,
    private service: AccountService,
    private activatedRoute: ActivatedRoute,
    private apiservice: APIService,
    private authservice: AuthService,
    public router: Router,
    private env: EnvService) {
      //this.FbUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).fbLink;
      this.downloadtag = this.env.themeDefaultSetting(this.env.CURRANT_THEME).downloadTag;
      this.whUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).whLink;
      this.infoEmail = this.env.themeDefaultSetting(this.env.CURRANT_THEME).infoEmail;
      this.operatorId=this.env.ISENV;
    
  }

  ngOnInit() {
    this.showloader=true;
    this.getCasinoGame();
    this.getlandingEvent();
    this.getInplayMatches();
  }

  policy(){
    this.chpolicy = this.chpolicy === 'none' ? 'flex' : 'none';
  }
  terms(){
    this.chgtc = this.chgtc === 'none' ? 'flex' : 'none';
  }
  rules(){
    this.chrar = this.chrar === 'none' ? 'flex' : 'none';
  }
  kyc(){
    this.chkyc = this.chkyc === 'none' ? 'flex' : 'none';
  }
  responsible(){
    this.chrg = this.chrg === 'none' ? 'flex' : 'none';
  }
  about(){
    this.chau = this.chau === 'none' ? 'flex' : 'none';
  }
  self(){
    this.chSkyUnP1 = this.chSkyUnP1 === 'none' ? 'flex' : 'none';
  }
  underage(){
    this.chSkyUnP = this.chSkyUnP === 'none' ? 'flex' : 'none';
  }







getCasinoGame(){
  /*if(this.operatorId==1){
  this.cList=[ 
     //{"id":'800001',"game_name":'In-Play',"gamed":'1',"game_code":'RG',"image":"/assets/image/media/Banner-2.jpg"},
     {"id":'400086',"game_name":'Horse Book',"gamed":'1',"game_code":'AWC',"image":"/assets/image/media/horse.64c056fc.jpg"},
     {"id":'400331',"game_name":'Ludo Bet',"gamed":'1',"game_code":'AWC',"image":"/assets/image/media/400331.jpg"},
     {"id":'100001',"game_name":'blackjack',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/banner_blackjack-half.jpg"},
     {"id":'200138',"game_name":'Super Sic Bo',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/banner_SicBo-Jili-half.jpg"},
     {"id":'400000',"game_name":'SEXYBCRT LOBBY',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/banner_AESexy-half.a5282bd5.jpg"},
     {"id":'400050',"game_name":'KINGMAKER LOBBY',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/kingmaker.jpg"},
   {"id":'204098',"game_name":'Teen Patti',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/500001.jpg"},
   {"id":'600000',"game_name":'JiLi Lobby',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600000.jpg"},
   {"id":'900001',"game_name":'7 Up Down',"gamed":'0',"game_code":'RG',"image":"/assets/image/media/banner_sevenUpDown-half.jpg"},
   {"id":'400095',"game_name":'Cash Rocket',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400095.jpg"},
   {"id":'201430',"game_name":'Crazy Coin Flip',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/201430.jpg"},
   {"id":'400061',"game_name":'Number Matka',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400061.jpg"},
   {"id":'400088',"game_name":'Color Game',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400088.png"},
   {"id":'900002',"game_name":'Roulette',"gamed":'0',"game_code":'RG',"image":"/assets/image/media/banner_casino-half.jpg"},
   {"id":'900000',"game_name":'Royal Gaming Lobby',"gamed":'0',"game_code":'RG',"image":"/assets/image/media/royalgamingimg.jpg"},
   {"id":'901001',"game_name":'Royal Gaming virtual',"gamed":'0',"game_code":'RG',"image":"/assets/image/media/7updownimg.jpg"},
   {"id":'200213',"game_name":'Blackjack Lobby',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200213.jpg"},
   {"id":'200214',"game_name":'Baccarat Lobby',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200214.jpg"},
   {"id":'200211',"game_name":'Dream Catcher',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200211.jpg"},
   {"id":'400056',"game_name":'Sicbo',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400056.jpg"},
   {"id":'400067',"game_name":'7Up7down',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400067.jpg"},
   {"id":'200212',"game_name":'Football Studio',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200212.jpg"},
   {"id":'200204',"game_name":'Side Bet City',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200204.jpg"},
   {"id":'200294',"game_name":'Salon Privé Blackjack E',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200294.jpg"},
   {"id":'100046',"game_name":'Teen Patti',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100046.jpg"},
   {"id":'100063',"game_name":'Andar Bahar',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100063.jpg"},
   {"id":'100066',"game_name":'Lucky 7',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100066.jpg"},
   {"id":'100068',"game_name":'Sic Bo',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100068.jpg"},
   {"id":'200139',"game_name":'Dragon Tiger (vip)',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200098.jpg"},
   {"id":'600009',"game_name":'7 UP-DOWN',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600009.jpg"},
   {"id":'600010',"game_name":'Lucky Number',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600010.jpg"},
   {"id":'600012',"game_name":'AK47',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600012.jpg"},
   {"id":'600013',"game_name":'Andar Bahar',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600013.jpg"},
   {"id":'600064',"game_name":'7up7down',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600064.jpg"},
   {"id":'600065',"game_name":'Sic Bo',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600065.jpg"},
   {"id":'600110',"game_name":'TeenPatti Joker',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600110.jpg"},
   {"id":'600111',"game_name":'Callbreak Quick',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600111.jpg"},
   {"id":'600112',"game_name":'TeenPatti 20-20',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600112.jpg"},
   {"id":'100082',"game_name":'Ultimate Roulette',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100082.jpg"},
   {"id":'400062',"game_name":'Card Matka',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400062.jpg"},
   {"id":'400068',"game_name":'Bai Buu',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400068.jpg"},
   {"id":'400070',"game_name":'Baccarat',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400070.jpg"},
   {"id":'400075',"game_name":'Coin Toss',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400075.jpg"},
   {"id":'400078',"game_name":'32 Cards',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400078.jpg"}
  ]
}
else if(this.operatorId==10001){
  this.cList=[ 
    {"id":'100001',"game_name":'blackjack',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/banner_blackjack-half.jpg"},
    {"id":'200138',"game_name":'Super Sic Bo',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/banner_SicBo-Jili-half.jpg"},
    {"id":'400000',"game_name":'SEXYBCRT LOBBY',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/banner_AESexy-half.a5282bd5.jpg"},
    {"id":'400050',"game_name":'KINGMAKER LOBBY',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/kingmaker.jpg"},
  {"id":'204098',"game_name":'Teen Patti',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/500001.jpg"},
  {"id":'600000',"game_name":'JiLi Lobby',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600000.jpg"},
  {"id":'900001',"game_name":'7 Up Down',"gamed":'0',"game_code":'RG',"image":"/assets/image/media/banner_sevenUpDown-half.jpg"},
  {"id":'400095',"game_name":'Cash Rocket',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400095.jpg"},
  {"id":'201430',"game_name":'Crazy Coin Flip',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/201430.jpg"},
  {"id":'400061',"game_name":'Number Matka',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400061.jpg"},
  {"id":'400088',"game_name":'Color Game',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400088.png"},
  {"id":'900002',"game_name":'Roulette',"gamed":'0',"game_code":'RG',"image":"/assets/image/media/banner_casino-half.jpg"},
  {"id":'900000',"game_name":'Royal Gaming Lobby',"gamed":'0',"game_code":'RG',"image":"/assets/image/media/royalgamingimg.jpg"},
  {"id":'901001',"game_name":'Royal Gaming virtual',"gamed":'0',"game_code":'RG',"image":"/assets/image/media/7updownimg.jpg"},
  {"id":'200213',"game_name":'Blackjack Lobby',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200213.jpg"},
  {"id":'200214',"game_name":'Baccarat Lobby',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200214.jpg"},
  {"id":'200211',"game_name":'Dream Catcher',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200211.jpg"},
  {"id":'400056',"game_name":'Sicbo',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400056.jpg"},
  {"id":'400067',"game_name":'7Up7down',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400067.jpg"},
  {"id":'200212',"game_name":'Football Studio',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200212.jpg"},
  {"id":'200204',"game_name":'Side Bet City',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200204.jpg"},
  {"id":'200294',"game_name":'Salon Privé Blackjack E',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200294.jpg"},
  {"id":'100046',"game_name":'Teen Patti',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100046.jpg"},
  {"id":'100063',"game_name":'Andar Bahar',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100063.jpg"},
  {"id":'100066',"game_name":'Lucky 7',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100066.jpg"},
  {"id":'100068',"game_name":'Sic Bo',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100068.jpg"},
  {"id":'200139',"game_name":'Dragon Tiger (vip)',"gamed":'0',"game_code":'DC',"image":"/assets/image/media/200098.jpg"},
  {"id":'600009',"game_name":'7 UP-DOWN',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600009.jpg"},
  {"id":'600010',"game_name":'Lucky Number',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600010.jpg"},
  {"id":'600012',"game_name":'AK47',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600012.jpg"},
  {"id":'600013',"game_name":'Andar Bahar',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600013.jpg"},
  {"id":'600064',"game_name":'7up7down',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600064.jpg"},
  {"id":'600065',"game_name":'Sic Bo',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600065.jpg"},
  {"id":'600110',"game_name":'TeenPatti Joker',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600110.jpg"},
  {"id":'600111',"game_name":'Callbreak Quick',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600111.jpg"},
  {"id":'600112',"game_name":'TeenPatti 20-20',"gamed":'0',"game_code":'Jili',"image":"/assets/image/media/600112.jpg"},
  {"id":'100082',"game_name":'Ultimate Roulette',"gamed":'0',"game_code":'EZUGI',"image":"/assets/image/media/100082.jpg"},
  {"id":'400062',"game_name":'Card Matka',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400062.jpg"},
  {"id":'400068',"game_name":'Bai Buu',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400068.jpg"},
  {"id":'400070',"game_name":'Baccarat',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400070.jpg"},
  {"id":'400075',"game_name":'Coin Toss',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400075.jpg"},
  {"id":'400078',"game_name":'32 Cards',"gamed":'0',"game_code":'AWC',"image":"/assets/image/media/400078.jpg"}
    ]
  }
  else{
    
  }*/

  this.cList=[ 
    {"id":'100001',"game_name":'Blackjack Gold 5',"gamed":'0',"game_code":'EZUGI',"image":"https://cdn.dreamcasino.live/ezugi/ezg_blackjackgold5.webp"},
    {"id":'100002',"game_name":'Blackjack Gold 4',"gamed":'0',"game_code":'EZUGI',"image":"http://cdn.dreamcasino.live/gold_blackjack_4.webp"},
    {"id":'100080',"game_name":'Royal Poker',"gamed":'0',"game_code":'EZUGI',"image":"https://hx-app-assets.s3.eu-west-2.amazonaws.com/gap_casino/ezg_royal_poker.jpg"},
    {"id":'100082',"game_name":'Ultimate Roulette',"gamed":'0',"game_code":'EZUGI',"image":"https://cdn.dreamdelhi.com/ezugi/ultimate_roulette.webp"},
  {"id":'100067',"game_name":'32 Cards',"gamed":'0',"game_code":'EZUGI',"image":"http://cdn.dreamcasino.live/32cards.webp"},
  {"id":'100073',"game_name":'Salon Prive Blackjack',"gamed":'0',"game_code":'EZUGI',"image":"https://hx-app-assets.s3.eu-west-2.amazonaws.com/gap_casino/ezg_blackjack_salonprive.jpg"},
  {"id":'100046',"game_name":'Teen Patti',"gamed":'0',"game_code":'EZUGI',"image":"http://cdn.dreamcasino.live/teen_patti_227100.webp"},
  {"id":'100049',"game_name":'Baccarat',"gamed":'0',"game_code":'EZUGI',"image":"https://cdn.dreamcasino.live/ezugi/ezg_baccarat.webp"},
  {"id":'100058',"game_name":'Baccarat Knockout',"gamed":'0',"game_code":'EZUGI',"image":"https://cdn.dreamcasino.live/ezugi/ezg_goldenbaccaratknockout.webp"},


  {"id":'200296',"game_name":'Evolution Top Games',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_topgames.webp"},
  {"id":'200093',"game_name":'Super Spade Club Lobby',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/superspadeclub/super-spade-games-lobby-thumb.webp"},
  {"id":'200211',"game_name":'Dream Catcher',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_livedreamcatcher.webp"},
  {"id":'200109',"game_name":'Teen Patti',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/ssc_teenpatti.webp"},
  {"id":'200110',"game_name":'NC Andar Bahar',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/ssc_ncandarbahar.webp"},
  {"id":'200094',"game_name":'Speed Andar Bahar (vip)',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/superspadeclub/andarbahar-vip-thumb.webp"},
  {"id":'200098',"game_name":'Dragon Tiger (vip)',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/superspadeclub/dragontiger-vip-thumb.webp"},
  {"id":'200138',"game_name":'Super Sic Bo',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_supersicbo.webp"},
  {"id":'200139',"game_name":'Dragon Tiger',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_dragontiger.webp"},
  {"id":'200000',"game_name":'Peek Baccarat',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamdelhi.com/dc/baccarat-nocommision.webp"},
  {"id":'200140',"game_name":'Speed Baccarat A',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_livespeedbaccarata.webp"},
  {"id":'200157',"game_name":'Blackjack A',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_liveblackjacka.webp"},
  {"id":'200291',"game_name":'Gonzos Treasure Hunt',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_gonzostreasurehunt_th.webp"},
  {"id":'200295',"game_name":'Fan Tan',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_fantan.webp"},
  {"id":'200192',"game_name":'Roulette',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_liveroulette.webp"},
  {"id":'200204',"game_name":'Side Bet City',"gamed":'0',"game_code":'DC',"image":"https://cdn.dreamcasino.live/evo_sidebetcity.webp"},

  {"id":'900000',"game_name":'Royal Gaming Live Lobby',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamcasino.live/rg_live_lobby.webp"},
  {"id":'900001',"game_name":'7 Up Down',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamcasino.live/rg_7up_7down.webp"},
  {"id":'900003',"game_name":'Teen Patti',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamcasino.live/rg_teen_patti.webp"},
  {"id":'900006',"game_name":'Baccarat',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamcasino.live/rg_cricket_war.webp"},
  {"id":'900009',"game_name":'Casino War',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamcasino.live/rg_casino_war.webp"},
  {"id":'900014',"game_name":'HighLow',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamcasino.live/rg_high_low.webp"},
  {"id":'900021',"game_name":'Lucky7',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamcasino.live/rg_lucky7.webp"},
  {"id":'900023',"game_name":'Akbar Romeo Walter',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamcasino.live/rg_arw.webp"},
  {"id":'900027',"game_name":'Dragon Tiger One day',"gamed":'0',"game_code":'RG',"image":"https://cdn.dreamdelhi.com/rg/dragon_tiger_one_day.webp"},


  {"id":'600000',"game_name":'JiLi Lobby',"gamed":'0',"game_code":'Jili',"image":"https://cdn.dreamdelhi.com/jili/jili_lobby1.webp"},
  {"id":'600012',"game_name":'AK47',"gamed":'0',"game_code":'JiLi',"image":"http://cdn.dreamcasino.live/jili/Jili_AK47.webp"},
  {"id":'600013',"game_name":'Andar Bahar',"gamed":'0',"game_code":'Jili',"image":"http://cdn.dreamcasino.live/jili/Jili_Andar_Bahar.webp"},
  {"id":'600014',"game_name":'Rummy',"gamed":'0',"game_code":'Jili',"image":"http://cdn.dreamcasino.live/jili/Jili_Rummy.webp"},
  {"id":'600064',"game_name":'7up7down',"gamed":'0',"game_code":'Jili',"image":"https://cdn.dreamdelhi.com/jili/jili_7up7down.webp"},
  {"id":'600065',"game_name":'Sic Bo',"gamed":'0',"game_code":'Jili',"image":"https://cdn.dreamdelhi.com/jili/jili_sicbo.webp"},
  {"id":'600110',"game_name":'TeenPatti Joker',"gamed":'0',"game_code":'Jili',"image":"https://hx-app-assets.s3.eu-west-2.amazonaws.com/gap_casino/jili_teenpatti_joker.webp"},
  {"id":'600111',"game_name":'Callbreak Quick',"gamed":'0',"game_code":'Jili',"image":"https://hx-app-assets.s3.eu-west-2.amazonaws.com/gap_casino/jili_callbreak_quick.webp"},
  {"id":'600112',"game_name":'TeenPatti 20-20',"gamed":'0',"game_code":'Jili',"image":"https://hx-app-assets.s3.eu-west-2.amazonaws.com/gap_casino/jili_teenpatti_20-20.webp"},


  {"id":'400000',"game_name":'SEXYBCRT LOBBY',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/sexybcrt_lobby.webp"},
  {"id":'400050',"game_name":'KINGMAKER LOBBY',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/kingmaker_lobby.webp"},
  {"id":'400350',"game_name":'RT SLOT LOBBY',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/rt_lobby.webp"},
  {"id":'400056',"game_name":'sicbo',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/kingmaker/sicbo.webp"},
  {"id":'400061',"game_name":'NumberMatka',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/kingmaker/numbermatka.webp"},
  {"id":'400062',"game_name":'CardMatka',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/kingmaker/cardmatka.webp"},
  {"id":'400075',"game_name":'Coin Toss',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/kingmaker/cointoss.webp"},
  {"id":'400067',"game_name":'7 Up 7 Down',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/kingmaker/7up7down.webp"},
  {"id":'400068',"game_name":'Bai Buu',"gamed":'0',"game_code":'AWC',"image":"http://hx-app-assets.s3.eu-west-2.amazonaws.com/gap_casino/kingmaker/BaiBuu.jpeg"},
  {"id":'400070',"game_name":'Baccarat',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/kingmaker/Bacarrat.webp"},
  {"id":'400088',"game_name":'Color Game',"gamed":'0',"game_code":'AWC',"image":"https://cdn.dreamdelhi.com/awc/color_game.webp"},

  // {"id":'400436',"game_name":'RT TABLE LOBBY',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/rt_lobby_2.webp"},
  // {"id":'400450',"game_name":'VENUS LOBBY',"gamed":'0',"game_code":'AWC',"image":"http://cdn.dreamcasino.live/venus_lobby.webp"},



    ]
  
}
getTokenId() {
  let ROYALTOKEN_KEY: any = localStorage.getItem('ROYALTOKEN_KEY');
  return JSON.parse(ROYALTOKEN_KEY)?.token;
}
getCasinoUrl(item:any) {
  if (this.getTokenId()) {
  this.router.navigate(['/casinodetail/'+ item?.id +'/' + item?.game_code]);
  }
  else{
    this.router.navigate(['/login']);
  }
}

getlandingEvent(){
  this.authservice.getLandingEventDetail('').subscribe((res) => {
    if (res.status === 1 && res.data != null) {
    const data= this.authservice.stringDecryption(res.responseData_array);
    const data1=this.authservice.stringDecryption(res.data);
    console.log('data1:' + JSON.stringify(data1));
    for (const data of data1) {
      const cData = new SportListObj(data);
      this.sList.push(cData);
    }
    
    this.cdr.detectChanges();
    this.showloader=false;
  }
  else{
    this.showloader=false;
  }
  });
  
}
getInplayMatches() {
  this.apiservice.getLanInplaylist().subscribe((res) => {
    const data1= this.authservice.stringDecryption(res.data);
    console.log('Inside getInplayMatches value of data1:' + JSON.stringify(data1));
    this.inplayList = data1['inplay'];
    this.inplayListTmp = data1;
    this.isNoData = 1;
    // loop for no data//
    for (const item of this.inplayListTmp['inplay']) {
        console.log('Inside getInplayMatches item:' + JSON.stringify(item));
        if (item.list.length) {
          console.log('Inside getInplayMatches item:' + JSON.stringify(item));
          this.isNoData = 0;
        }
      }
      if(this.isNoData ==1 ){
        //this.inplayList = data1['today'];
        let i=0;
        for (const item of this.inplayListTmp['today']) {
          if (item.list.length && i < 1) {
            this.inplayList.push(item);
            i++;
          }
        }
        console.log('this.inplayList:' + JSON.stringify(this.inplayList));
      }
      let tmp = 0;
      data1.inplay.forEach((item:any) => {
        tmp += item.list.length;
      });
    // this.spinner.hide();
    //this.showLoader = false;
    //this.cdRef.detectChanges();
  }, (error) => {
    // this.spinner.hide();
    //this.showLoader = false;
  });
}
  
}
