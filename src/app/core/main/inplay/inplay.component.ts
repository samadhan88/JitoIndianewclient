import { ChangeDetectorRef, Component, Injector, OnInit } from '@angular/core';
import { BaseComponent } from 'src/app/shared/components/common.component';
import { APIService } from 'src/app/shared/services/api.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { EnvService } from 'src/app/shared/services/env.service';

@Component({
  selector: 'app-inplay',
  templateUrl: './inplay.component.html',
  styleUrls: ['./inplay.component.scss']
})
export class InplayComponent extends BaseComponent implements OnInit {
  sportName: string;
  public inplayList: any;
  public inplayListTmp: any;
  public primaryColor: string = '';
  public assetsUrl: string = '';
  newsData: string = '';
  public isNoData: number = 0;
  public loader: string;
  public CommentData: any = [];
  public gameList: any[] = [];
  public caList: any[] = [];
  public cList: any[] = [];
  showLoader = false;
  constructor(inj: Injector,private apiservice: APIService,private env: EnvService,private auth:AuthService,private cdRef: ChangeDetectorRef) {
    super(inj);
    this.loader = this.env.themeDefaultSetting(this.env.CURRANT_THEME).loader;
    this.sportName = 'inplay';
    //this.getTeenpatti();
   }

  ngOnInit(): void {
    // this.spinner.show();
    this.showLoader = true;
    this.getInplayMatches();
    //this.getCasinoGames(null);
  }
  onDashboradClick(sport: string) {
    this.isNoData = 1;
    this.sportName = sport;
    this.inplayList = this.inplayListTmp[sport];
    for (const item of this.inplayListTmp[sport]) {
      if (item.list.length) {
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
    }
    this.cdRef.detectChanges();
  }
  getInplayMatches() {
    this.apiservice.getLanInplaylist().subscribe((res) => {
      const data1= this.auth.stringDecryption(res.data);
      console.log('Inside getInplayMatches value of data1:' + JSON.stringify(data1));
      this.newsData=this.auth.stringDecryption(res.commentry);
      this.inplayList = data1[this.sportName];
      this.inplayListTmp = data1;
      this.isNoData = 1;
      // loop for no data//
      for (const item of this.inplayListTmp[this.sportName]) {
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
      this.showLoader = false;
      this.cdRef.detectChanges();
    }, (error) => {
      // this.spinner.hide();
      this.showLoader = false;
    });
  }
  getTeenpatti() {

    this.auth.getLandingTeenpatti().subscribe((res) => {
      if (res.status === 1) {
        this.gameList= this.auth.stringDecryption(res.teenPattiData);
        this.cdRef.detectChanges();
      }
    });

  }

  getCasinoGames(data1:any) {
    const data = {game_code: 'game_code', gametype: 'category', platform: "product"};
    this.apiservice.getCasionList(data).subscribe((res) => {
      if (res.status === 1) {
        this.caList = res.data;
        this.cList=res.data;
         let j=0;
         for(let i=0;i<this.caList.length;i++){
              this.cList[j++].thumb = 'https://gameapi.lcx247.live/'+ this.caList[i].thumb;
             
            //}
         }
        this.cdRef.detectChanges();
      }
    });
        this.cdRef.detectChanges();
  }
}
