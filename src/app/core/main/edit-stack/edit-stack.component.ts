import {Component, Input, OnInit,ChangeDetectorRef, AfterViewInit, Injector, ViewChild, ElementRef, ViewRef} from '@angular/core';
import { AuthService } from 'src/app/shared/services/auth.service';
import { BroadcastService } from 'src/app/shared/services/broadcast.service';
@Component({
  selector: 'app-edit-stack',
  templateUrl: './edit-stack.component.html',
  styleUrls: ['./edit-stack.component.scss']
})
export class EditStackComponent {
  public errorMsg: string;
  public stackPriceArr: any = [];
  public stackValue: number;
  public isActiveTab: number;
  public isActive: boolean;
  public defaultStake: any;
  public defaultStakeID: string;
  public stackId: any;
  public stackvalue: any;
  public bindButton: any;
  public stackButtion: any;
  public primaryColor: string;
  @ViewChild('stackValue', {static: false}) stackValues: ElementRef;
  constructor(inj: Injector,
    public changedRef: ChangeDetectorRef,
    private auth: AuthService,
    public broadcastService: BroadcastService
    //private commonService: SharedataService,
    //private service: APIService,
    //private alert: AlertService,
  //  private betServie: BetplaceService,
    ) { 
//super(inj);
this.isActiveTab = 1;
this.isActive = false;
const body = document.getElementsByTagName('body')[0];
body.classList.remove('right-bar-enabled');
}
ngOnInit(): void {
  //this.primaryColor = this.sysConfigDt.themeDefaultSetting(this.sysConfigDt.CURRANT_THEME).primaryColor;
  //this.spinner.show();
  this.getBetOption(null);
}
ngAfterViewInit(): void {

  //this.stackButtion = this.setStackShortcut(this.getToken('betstack'));
}
numberOnly(event:any): boolean {
  
  const charCode = (event.which) ? event.which : event.keyCode;
  if (charCode > 31 && (charCode < 48 || charCode > 57)) {
    return false;
  }
  return true;

}
addStackPrice() {
  this.errorMsg = '';
  this.stackValue = Number(this.stackValues.nativeElement.value);
  if (this.stackValue !== null && this.stackValue !== 0 && this.stackValue !== undefined && this.stackValue >= 10) {
    if (this.stackPriceArr.length <= 6) {
      let index = $.map(this.stackPriceArr, (item) => {
        return item;
      }).indexOf(this.stackValue);
      if (index < 0) {
        this.defaultStake=this.stackValue;
        this.stackPriceArr.push(this.stackValue);
        this.stackPriceArr = this.stackPriceArr.sort((a:any, b:any) => a - b);
        this.stackValue = -1;
        // this.updateOprionInLocalStorage();
        this.stackValues.nativeElement.value = '';
        this.saveStack();
      } else {
        this.errorMsg = 'Already exist..!! Please try another..';
      }
    } else {
      this.errorMsg = 'Maximum stack button Seven!';
    }
  } else if (this.stackValue !== null && (this.stackValue === 0 || this.stackValue === undefined)) {
    this.errorMsg = 'stack button value zero or empty not valid!';
  } else if (this.stackValue !== null && this.stackValue < 10) {
    this.errorMsg = 'Minimum stack button value is greater than 10 or equal!';
  }
  console.log('Inside addStackPrice after value of this.stackPriceArr:' + JSON.stringify(this.stackPriceArr));
}

/*addStackPrice() {
  //this.errorMsg = '';
  this.stackValue = Number(this.stackValues.nativeElement.value);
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
//}
removeStackPrice(index:any) {
  //if (this.stackPriceArr.length > 0) {
    //console.log('Inside removeStackPrice value of index:' + JSON.stringify(index));
    const data = {id: index};
    this.auth.removeBetOptions(data).subscribe((response: any) => {
      if (response.status === 1) {
        this.getBetOption(null);
      }
    });
  //}
}
/*saveStack() {

  if (this.stackId == null) {
    const input1 = document.getElementById('userCoin') as HTMLInputElement | null;
    const value1 = input1?.value;
    const data = { "id": this.defaultStakeID, "stake": value1 };
    //this.setToken('betstack', strOptions);
    this.auth.setBetOptions(data).subscribe((response: any) => {
      if (response.status === 1) {
        this.broadcastService.broadcast('updateBet', true);
        //this.opensettingmodel = this.opensettingmodel === 'none' ? 'block' : 'none';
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
        //this.opensettingmodel = this.opensettingmodel === 'none' ? 'block' : 'none';
      }
    });
  }

}*/
saveStack() {
      if (this.stackPriceArr.length > 0) {
        const strOptions = this.stackPriceArr + '';
        console.log('Inside strOptions' + JSON.stringify(strOptions));
        const data = {bet_option: this.defaultStake};
//        this.setToken('betstack', strOptions);
        this.auth.updateBetOptions(data).subscribe((response: any) => {
          if (response.status === 1) {
            // this.alert.success(response.message);
            this.broadcastService.broadcast('updateBet', true);
            this.getBetOption(null);
          }
        });
      }
    }
opensetting() {
  //this.editStake = true;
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
  //this.opensettingmodel = this.opensettingmodel === 'none' ? 'block' : 'none';
}
getBetOption(strOptions: any) {

  const data = {};
  this.auth.getBetOptions(data).subscribe((res) => {
    if (res.status === 1) {
      // const data = this.auth.stringDecryption(res.data);
      //if (data.betOption) {
      this.stackPriceArr = res.data;
      this.defaultStake = this.stackPriceArr[0].bet_option;
      this.defaultStakeID = this.stackPriceArr[0].id;
      //console.log('this.stackPriceArr:' + JSON.stringify(this.stackPriceArr));
      //this.setToken('betstack', data.betOption);
      //}
    }
  });

}
optionSplit(data:any) {
  console.log('Inside optionSplit after value of data:' + JSON.stringify(data));
  //const opData = data.split(',');
  const tmp:any = [];
  let strOption = '';
  data.forEach((item:any, index:any) => {
    if (index < 7) {
      tmp.push(item?.bet_option);
      if (strOption === '') {
        strOption += item;
      } else {
        strOption += ',' + item;
      }
    }
  });
  console.log('Inside optionSplit after value of tmp:' + JSON.stringify(tmp));
  //this.setToken('betstack', strOption);
  return tmp;
}

}
