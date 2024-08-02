import { Component, ChangeDetectorRef, OnInit, Injector, ViewChild, ElementRef } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { SharedataService } from '../../services/sharedata.service';
import { AccountService } from 'src/app/shared/services/account.service';
import { APIService } from 'src/app/shared/services/api.service';
import { BaseComponent } from 'src/app/shared/components/common.component';
import { BroadcastService } from '../../services/broadcast.service';
import { EnvService } from 'src/app/shared/services/env.service';
//import { DetailComponent } from 'src/app/core/main/detail/detail.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  //providers: [DetailComponent]
})
export class HeaderComponent extends BaseComponent implements OnInit {
  @ViewChild('stackValue', { static: false }) stackValues: ElementRef;
  public CommentData: any;
  public interval300: any;
  public userData: any;
  public stackId: any;
  public stackvalue: any;
  public userBal: any;
  public userExp: any;
  public eventData: any;
  public logoUrl: string;
  public betData: any[] = [];
  public liveBetList: any[] = [];
  public imageshow: boolean = false;
  public balshow: boolean = true;
  public editStake: boolean = true;
  public stackPriceArr: any = [];
  public stackValue: number;
  public defaultStake: string;
  public defaultStakeID: string;
  opensettingmodel = 'none';
  openbetsmodel = 'none';
  openbetsdetailmodel = 'none';
  constructor(inj: Injector, private auth: AuthService,
    public commonService: SharedataService,
    public apiser: APIService,
    private service: AccountService,
    //public detail: DetailComponent,
    private env: EnvService,
    private cdr: ChangeDetectorRef,
    public broadcastService: BroadcastService
  ) {
    super(inj);

    this.logoUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).logo;
    //this.operatorId=this.env.ISENV;

    if (this.getTokenId()) {
      this.getUserData();
      this.interval300 = setInterval(() => {
        this.getUserData();
      }, 5000)
      this.getBetOption(null);
      //this.getbetsData();
    }
  }
  ngOnInit() {
    this.broadcastService.on('placeBet').subscribe(res => {
      this.getUserData();
    });
  }
  ngOnDestroy() {
    clearInterval(this.interval300);
  }
  getTokenId() {
    let ROYALTOKEN_KEY: any = localStorage.getItem('ROYALTOKEN_KEY');
    return JSON.parse(ROYALTOKEN_KEY)?.token;
  }
  toggleTv(){
    this.commonService.showTv = !this.commonService.showTv;
    if(this.commonService.showTv){
      this.broadcastService.broadcast("showTv",true);
    }
    
  }
  getbetsData() {
    this.apiser.openCurrentBet({}).subscribe((res) => {
      if (res.status === 1) {



        if (res?.matchodd?.length > 0) {
          for (const item of res?.matchodd) {
            this.liveBetList.push(item);
          }

        }
        if (res?.bookmaker?.length > 0) {
          for (const item of res?.bookmaker) {
            this.liveBetList.push(item);
          }

        }
        if (res?.fancymarket?.length > 0) {
          for (const item of res?.fancymarket) {
            this.liveBetList.push(item);
          }
        }
        console.log('this.liveBetList:' + JSON.stringify(this.liveBetList));
      }
      //this.spinner.hide();
      this.cdr.detectChanges();
    });
  }
  openbets() {
    this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
    this.liveBetList = [];
    this.apiser.openCurrentBet({}).subscribe((res) => {
      if (res.status === 1) {



        if (res?.matchodd?.length > 0) {
          for (const item of res?.matchodd) {
            this.liveBetList.push(item);
          }

        }
        if (res?.tiedmatch?.length > 0) {
          for (const item of res?.tiedmatch) {
            this.liveBetList.push(item);
          }

        }
        if (res?.bookmaker?.length > 0) {
          for (const item of res?.bookmaker) {
            this.liveBetList.push(item);
          }

        }
        if (res?.fancymarket?.length > 0) {
          for (const item of res?.fancymarket) {
            this.liveBetList.push(item);
          }
        }
        if (res?.odd_even?.length > 0) {
          for (const item of res?.odd_even) {
            this.liveBetList.push(item);
          }
        }
        if (res?.othermarket?.length > 0) {
          for (const item of res?.othermarket) {
            this.liveBetList.push(item);
          }
        }
        if (res?.winner?.length > 0) {
          for (const item of res?.winner) {
            this.liveBetList.push(item);
          }
        }
        console.log('this.liveBetList:' + JSON.stringify(this.liveBetList));
      }
      //this.spinner.hide();
      this.cdr.detectChanges();
    });
  }
  opensetting() {
    this.editStake = true;
    const data = {};
    this.auth.getBetOptions(data).subscribe((res) => {
      if (res.status === 1) {
        // const data = this.auth.stringDecryption(res.data);
        //if (data.betOption) {
        this.stackPriceArr = res?.data;
        this.defaultStake = this.stackPriceArr[0].bet_option;
        this.defaultStakeID = this.stackPriceArr[0].id;
        console.log('this.stackPriceArr:' + JSON.stringify(this.stackPriceArr));
        //this.setToken('betstack', data.betOption);
        //}
      }
    });
    this.opensettingmodel = this.opensettingmodel === 'none' ? 'block' : 'none';
  }
  getBetOption(strOptions: any) {

    const data = {};
    this.auth.getBetOptions(data).subscribe((res) => {
      if (res.status === 1) {
        // const data = this.auth.stringDecryption(res.data);
        //if (data.betOption) {
        this.stackPriceArr = res?.data;
        this.defaultStake = this.stackPriceArr[0].bet_option;
        this.defaultStakeID = this.stackPriceArr[0].id;
        //console.log('this.stackPriceArr:' + JSON.stringify(this.stackPriceArr));
        //this.setToken('betstack', data.betOption);
        //}
      }
    });

  }
  betoptionSplit(data: any) {
    const opData = data.split(',');
    const tmp: any[] = [];
    let strOption = '';
    opData.forEach((item: any, index: any) => {
      if (index < 7) {
        tmp.push(item);
        if (strOption === '') {
          strOption += item;
        } else {
          strOption += ',' + item;
        }
      }
    });
    this.setToken('betstack', strOption);
    return tmp;
  }
  addStackPrice() {
    //this.errorMsg = '';
    //this.stackValue = Number(this.stackValues.nativeElement.value);
    //if (this.stackValue !== null && this.stackValue !== 0 && this.stackValue !== undefined) {
    // if (this.stackPriceArr.length <= 6) {
    let index = $.map(this.stackPriceArr, (item) => {
      return item;
    }).indexOf(this.stackValue);
    if (index < 0) {
      this.stackPriceArr.push(this.stackValue);
      this.stackPriceArr = this.stackPriceArr.sort((a: any, b: any) => a - b);
      //this.stackValue = -1;
      //this.stackValues.nativeElement.value = '';
      this.saveStack();
    } else {
      //this.errorMsg = 'Already exist..!! Please try another..';
    }
    /*} else {
      //this.errorMsg = 'Maximum stack button Six!';
    }*/
    /*}  else if (this.stackValue !== null && (this.stackValue === 0 || this.stackValue === undefined)) {
      //this.errorMsg = 'stack button value zero or empty not valid!';
    } else if (this.stackValue !== null ) {
      //this.errorMsg = 'Minimum stack button value is greater than 10 or equal!';
    }*/
  }
  getIdStack(item: any) {
    this.stackId = item?.id;
    //console.log('stackId:' + this.stackId + 'this.stackvalue' + this.stackvalue);
  }
  saveStack() {

    if (this.stackId == null) {
      const input1 = document.getElementById('userCoin') as HTMLInputElement | null;
      const value1 = input1?.value;
      const data = { "id": this.defaultStakeID, "stake": value1 };
      //this.setToken('betstack', strOptions);
      this.auth.setBetOptions(data).subscribe((response: any) => {
        if (response.status === 1) {
          this.broadcastService.broadcast('updateBet', true);
          this.opensettingmodel = this.opensettingmodel === 'none' ? 'block' : 'none';
        }
      });
    }
    else {
      const input1 = document.getElementById('stakeEdit_322') as HTMLInputElement | null;
      const value1 = input1?.value;
      //console.log('value1' + value1 + ':this.stackId' + this.stackId);
      const data = { "id": this.stackId, "stake": this.stackvalue };
      //this.setToken('betstack', strOptions);
      this.auth.setBetOptions(data).subscribe((response: any) => {
        if (response.status === 1) {
          this.broadcastService.broadcast('updateBet', true);
          this.opensettingmodel = this.opensettingmodel === 'none' ? 'block' : 'none';
        }
      });
    }

  }
  /*getAndSetBetOptions() {
    if (this.getToken('') !== null) {
      this.stackPriceArr = this.optionSplit(this.getToken('betstack'));
    } else {
      this.service.headerCall().subscribe((res) => {
        if (res.status === 1) {
          const data= this.service.stringDecryption(res.data);
          if (data.betOption) {
            this.stackPriceArr = this.optionSplit(data.betOption);
            this.setToken('betstack', data.betOption);
          }
        }
      });
    }
  }*/
  optionSplit(data: any) {
    const opData = data.split(',');
    let strOption = '';
    opData.forEach((item: any, index: any) => {
      if (index < 7) {
        if (strOption === '') {
          strOption += item;
        } else {
          strOption += ',' + item;
        }

      }
    });
    return strOption;
  }
  editStakeHide() {
    const input1= document.getElementById('stakeEdit_' + this.stackId ) as HTMLInputElement | null;
    this.stackvalue= input1?.value;
    this.editStake = !this.editStake;
    //console.log('this.stackvalue' + this.stackvalue);
  }

  getUserData() {
    this.auth.headerCall().subscribe((res) => {
      if (res.status === 1) {
        const data = this.auth.stringDecryption(res.data);
        this.userData = data?.balance;
        this.userBal=(+data?.balance?.balance).toFixed(2);
        this.userExp=(+data?.balance?.expose).toFixed(2);
     //   console.log('Inside getUserData data:' + JSON.stringify(data));
        this.CommentData = data.globalCommentary;
        // debugger
        if (data.eventDetailTiming.app) {
          window.localStorage.setItem('eventDetailTiming', data.eventDetailTiming.app);
        }
        if (data.oddsTiming.app) {
          window.localStorage.setItem('oddsTiming', data.oddsTiming.app);
        }
        if (this.interval300) {
          // window.localStorage.setItem('lastActiveDate', new Date().toISOString());
        }
      }
      else {
        this.auth.accessDenide();
      }
    });

  }
  Rfresh() {
    this.imageshow = true;
    this.balshow = false;
    this.auth.headerCall().subscribe((res) => {
      if (res.status === 1) {
        const data = this.auth.stringDecryption(res.data);
        this.userData = data?.balance;
        console.log('Inside getUserData data:' + JSON.stringify(data));
        this.CommentData = data.globalCommentary;
        this.imageshow = false;
        this.balshow = true;
      }
    });
  }
  openDetail(item: any) {
    this.openbetsdetailmodel = this.openbetsdetailmodel === 'none' ? 'block' : 'none';
    this.eventData = item?.eventname;
    console.log('item1:' + JSON.stringify(item));
    this.betData = item?.marketdata;
    /*for (const item1 of this.liveBetList) {
      //console.log('item1:' + JSON.stringify(item1));
      if (item1?.eid == item?.eid) {
        this.betData?.push(item1);
      }
    }*/
    //console.log('this.betData:' + JSON.stringify(this.betData));

  }

  checkDetailPage() {
    return this.router.url.includes('/detail');
  }
}
