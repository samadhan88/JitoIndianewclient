import { ChangeDetectorRef, Component, Injector, Renderer2 } from '@angular/core';
import { EventList } from '../../../shared/models/dashboard';
import { APIService } from 'src/app/shared/services/api.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/shared/services/auth.service';
import { BaseComponent } from 'src/app/shared/components/common.component';
@Component({
  selector: 'app-sports',
  templateUrl: './sports.component.html',
  styleUrls: ['./sports.component.scss']
})
export class SportsComponent extends BaseComponent {
  chpolicy = 'none';
  showLoader = false;
  chgtc = 'none';
  chrar = 'none';
  chkyc = 'none';
  chrg = 'none';
  chau = 'none';
  chSkyUnP1 = 'none';
  public FbUrl: string;
  chSkyUnP = 'none';
  public aList: any[] = [];
  public sList: any;
  public aListTMP:any;
  sportname: any;
  public cTime: any;
  public evTime: any;
  public tomorr: any;
  public tomConv: any;
  public whUrl: string;
  public loader: string;
  public downloadTag: string;
  public downloadtag: string;
  public infoEmail: string;
  public gameList: any[] = [];
  public caList: any[] = [];
  public cList: any[] = [];
  slideConfig = {
    slidesToShow: 1,
    infinite: true,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  }
  constructor(inj: Injector, private renderer: Renderer2,
    private apiservice: APIService,
    private cdRef: ChangeDetectorRef,
    private env: EnvService,
    private auth: AuthService) {
    super(inj);
    this.loader = this.env.themeDefaultSetting(this.env.CURRANT_THEME).loader;
    this.downloadtag = this.env.themeDefaultSetting(this.env.CURRANT_THEME).downloadTag;
    this.FbUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).fbLink;
    this.whUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).whLink;
    this.infoEmail = this.env.themeDefaultSetting(this.env.CURRANT_THEME).infoEmail;
    this.sportname = this.activatedRoute.snapshot.params['slug'];
    if (this.activatedRoute.snapshot.params['slug']) {
      this.sportname = this.activatedRoute.snapshot.params['slug'];
    }
    else {
      this.sportname = 'cricket'
    }
    this.cTime = new Date();
    this.evTime = this.cTime.toISOString().split('T')[0];
    this.tomorr = new Date();
    this.tomorr.setDate(this.tomorr.getDate() + 1);
    this.tomConv = this.tomorr.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    // this.spinner.show();
    this.showLoader = true;
    this.getEventListLatest();
    //this.getLiveGameData();
    //this.getCasinoGames(null);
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
  getEventListLatest() {
    this.auth.getLandingEventDetail('1').subscribe((res) => {
      if (res.status === 1 && res.data != null && res.data_1 != null) {
        const data1 = this.auth.stringDecryption(res.responseData_array);
        const data2 = this.auth.stringDecryption(res.data);
        this.sList = data2;
               console.log("Inside getEventListLatest value of data1:" + JSON.stringify(this.sList));
        this.aListTMP = data1;
        console.log("Inside this.aListTMP:" + JSON.stringify(this.aListTMP));
        if (this.sportname) {
          this.aList = this.aListTMP[this.sportname];
        }
        //console.log("Inside getEventListLatest value of data1:" + JSON.stringify(this.aList));
        // this.spinner.hide();
        this.showLoader = false;
        this.cdRef.detectChanges();
      }
      this.showLoader = false;
    });
  }
  landingEvent(slug:any) {
    this.router.navigateByUrl('/sports', { skipLocationChange: true })
      .then(() => this.router.navigate(['/sports/' + slug]));
  }

  getLiveGameData() { // user-data'
    this.auth.getLandingTeenpatti().subscribe((res) => {
      if (res.status === 1) {
        this.gameList = this.auth.stringDecryption(res.teenPattiData);
        this.cdRef.detectChanges();
      }
    });
  }

  getCasinoGames(data1:any) {
    const data = { game_code: 'game_code', gametype: 'category', platform: "product" };
    this.apiservice.getCasionList(data).subscribe((res) => {
      if (res.status === 1) {
        this.caList = res.data;
        this.cList = res.data;
        let j = 0;
        for (let i = 0; i < this.caList.length; i++) {
          this.cList[j++].thumb = 'https://gameapi.lcx247.live/' + this.caList[i].thumb;

          //}
        }
        this.cdRef.detectChanges();
      }
    });
    this.cdRef.detectChanges();
  }
}
