import { ChangeDetectorRef, Component, Injector, OnInit } from '@angular/core';
import { BaseComponent } from 'src/app/shared/components/common.component';
import { APIService } from 'src/app/shared/services/api.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { EnvService } from 'src/app/shared/services/env.service';

@Component({
  selector: 'app-multi-market',
  templateUrl: './multi-market.component.html',
  styleUrls: ['./multi-market.component.scss']
})
export class MultiMarketComponent extends BaseComponent implements OnInit {
  public loader: string;
  showLoader = false;
  public inplayList: any[]=[];
  constructor(inj: Injector,private apiservice: APIService,private env: EnvService,private auth:AuthService,private cdRef: ChangeDetectorRef) {
    super(inj);
    this.loader = this.env.themeDefaultSetting(this.env.CURRANT_THEME).loader;
   }

  ngOnInit(): void {
    this.showLoader = true;
    this.getInplayMatches();
  }

  getInplayMatches() {
    this.apiservice.getFavoritelist().subscribe((res) => {
      const data1= this.auth.stringDecryption(res.responseData_array);
      const data2= JSON.stringify(data1)
      console.log('Inside getInplayMatches value of data1:' + data2);
      //this.newsData=this.auth.stringDecryption(res.commentry);
      //this.inplayList = [{"slug":"cricket","type":"UPCOMING","sportId":4,"eventId":33305849,"match_id":"1034","title":"England Women v Pakistan Women","league":"Womens One Day Internationals","time":1716984000000,"is_fancy":1,"is_bm":2,"is_tv":1,"isToday":1,"isFavorite":1,"odds":[{"backPrice1":"1.08","layPrice1":"1.09"},{"backPrice1":"12.00","layPrice1":"12.50"}],"inPlay":14,"totalCount":15}];
      //this.inplayList = data1?.cricket;

      // loop for no data//
      if(data1?.cricket){
        for (const item of data1?.cricket) {
          this.inplayList.push(item);
        }
      }
      if(data1?.tennis){
        for (const item of data1?.tennis) {
          this.inplayList.push(item);
        }
      }
      if(data1?.football){
        for (const item of data1?.football) {
          this.inplayList.push(item);
        }
      }
      // this.spinner.hide();
      this.showLoader = false;
      this.cdRef.detectChanges();
    }, (error) => {
      // this.spinner.hide();
      this.showLoader = false;
    }
  );
  }
}
