import {Component, Input, OnInit, AfterViewInit, Injector, ViewChild, ElementRef, ViewRef} from '@angular/core';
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
  public bindButton: any;
  public stackButtion: any;
  public primaryColor: string;
  @ViewChild('stackValue', {static: false}) stackValues: ElementRef;
  constructor(inj: Injector,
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
/*ngOnInit(): void {
  this.primaryColor = this.sysConfigDt.themeDefaultSetting(this.sysConfigDt.CURRANT_THEME).primaryColor;
  //this.spinner.show();
  this.getAndSetBetOptions();
}
ngAfterViewInit(): void {

  this.stackButtion = this.setStackShortcut(this.getToken('betstack'));
}*/
numberOnly(event:any): boolean {
  /*
  const charCode = (event.which) ? event.which : event.keyCode;
  if (charCode > 31 && (charCode < 48 || charCode > 57)) {
    return false;
  }*/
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
        this.stackPriceArr.push(this.stackValue);
        this.stackPriceArr = this.stackPriceArr.sort((a:any, b:any) => a - b);
        this.stackValue = -1;
        // this.updateOprionInLocalStorage();
        this.stackValues.nativeElement.value = '';
        //this.saveStack();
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
removeStackPrice(index: number) {
  delete this.stackPriceArr[index];
  let i = 0;
  const newArr = new Array();
  this.bindButton = '';
  this.stackPriceArr.forEach((item:any) => {
    if (this.stackPriceArr[i] !== '') {
      newArr.push(item);
    }
    i++;
  });
  this.stackPriceArr = newArr;
  if (this.stackPriceArr.length === 0) {
  }
 // this.saveStack();
}
/*saveStack() {
  if (this.stackPriceArr.length > 0) {
    const strOptions = this.stackPriceArr + '';
    const data = {bet_option: strOptions};
    this.setToken('betstack', strOptions);
    this.auth.updateBetOptions(data).subscribe((response: any) => {
      if (response.status === 1) {
        // this.alert.success(response.message);
      }
    });
  }
}*/
/*getAndSetBetOptions() {
  if (this.getToken('betstack') !== null) {
    // this.stackPriceArr = this.getToken('betstack').split(',');
    console.log('Inside getAndSetBetOptions before value of this.stackPriceArr:' + JSON.stringify(this.stackPriceArr));
    this.stackPriceArr = this.optionSplit(this.getToken('betstack'));
    console.log('Inside getAndSetBetOptions after value of this.stackPriceArr:' + JSON.stringify(this.stackPriceArr));
  } else {
    this.auth.headerCall().subscribe((res) => {
      if (res.status === 1) {
        if (res.data.betOption) {
          this.stackPriceArr = this.optionSplit(res.data.betOption);
          //this.setToken('betstack', res.data.betOption);
        }
      }
    });
  }
  this.changedRef.detectChanges();
}*/
/*optionSplit(data) {
  console.log('Inside optionSplit after value of data:' + JSON.stringify(data));
  const opData = data.split(',');
  const tmp = [];
  let strOption = '';
  opData.forEach((item, index) => {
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
}*/

}
