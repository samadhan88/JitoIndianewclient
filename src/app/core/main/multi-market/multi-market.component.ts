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
  noData = false;
  public inplayList: any[]=[];
  constructor(inj: Injector,private apiservice: APIService,private env: EnvService,private auth:AuthService,private cdRef: ChangeDetectorRef) {
    super(inj);
    this.loader = this.env.themeDefaultSetting(this.env.CURRANT_THEME).loader;
   }

  ngOnInit(): void {
    this.showLoader = true;
    this.noData=false;
    this.getInplayMatches();
  }

  getInplayMatches() {
    this.apiservice.getFavoritelist().subscribe((res) => {
      if(res.status===1 && res.data!==null){
        const data1= this.auth.stringDecryption(res.responseData_array);
      const data2= JSON.stringify(data1)
      //console.log('Inside getInplayMatches value of data1:' + data2);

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
      this.showLoader = false;
      this.cdRef.detectChanges();

      }
      else{
        this.showLoader = false;
        this.noData=true;
      }
      
      
    }, (error) => {
      // this.spinner.hide();
      this.showLoader = false;
    }
  );
  }
}
