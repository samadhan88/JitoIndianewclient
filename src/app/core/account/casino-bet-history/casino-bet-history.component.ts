import {Component,ChangeDetectorRef, OnInit, Injector} from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import {AccountStatementList, AccountStatementObj, AccountStatementBetList, AccountStatementBetObj} from 'src/app/shared/models/account';
import { Router } from '@angular/router';
import {FormGroup, Validators, FormBuilder, AbstractControl, ValidationErrors} from '@angular/forms';
import * as moment from 'moment'; // Momentjs

@Component({
  selector: 'app-casino-bet-history',
  templateUrl: './casino-bet-history.component.html',
  styleUrls: ['./casino-bet-history.component.scss']
})
export class CasinoBetHistoryComponent {
  form: FormGroup;
  public profileData: any;
  public liveBetList: any;
  public filterData: object;
  public bList: any[];
  name1='';
  name2='';
  name3='';
  openbetsmodel = 'none';
  public filter: any = {};
  public fType: string;
  marketType:string;
  dateTime: any;
  public errorMsg: string = '';
  matchodd:boolean=true;
  bookmake:boolean=false;
  fancy:boolean=false;
  fancy2:boolean=false;
  casino:boolean=false;
  showloader:boolean=false;
  
  constructor(private cdr: ChangeDetectorRef,
    private service: AccountService,
    private authservice: AuthService,
    private formBuilder: FormBuilder,
    private router: Router,
    private env: EnvService) {
    
  }
  ngOnInit(): void {
    this.casinoBetHistory();
    this.dateTime = new Date();
      this.dateTime = moment( this.dateTime, 'MM-DD-YYYY HH:mm:ss',true).format("YYYY-MM-DD HH:mm:ss");
    setInterval(()=>{
      this.dateTime = new Date();
      this.dateTime = moment( this.dateTime, 'MM-DD-YYYY HH:mm:ss',true).format("YYYY-MM-DD HH:mm:ss");
    }, 1000)
    this.getProfileData();
  }
  createForm() {
    this.form = this.formBuilder.group({
      newPassword: ['', [Validators.required]],
      newPasswordConfirm: ['', [Validators.required,
        Validators.minLength(6),
        Validators.maxLength(20),
        // Validators.pattern(new RegExp('^((?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{6,20})'))
      ]],
      changePassword: ['', [Validators.required]]
    });
  }
  casinoBetHistory() {
    this.filter.start_date = moment().format('YYYY-MM-DD');
        this.filter.end_date = moment().format('YYYY-MM-DD');
    //this.spinner.show();
    this.showloader=true;
    this.filterData = {"start_date":this.filter.start_date,"end_date":this.filter.start_date,"isFirst":1,"cancel":0,"tnp":"xvgqSK1695369397791"};
    this.service.getcasinoBetHistory(this.filterData, 'fancy/casino-bet-history').subscribe((res) => this.intBetHistory(res));
  }
  intBetHistory(res:any) {
    //this.isFirst = 0;
    this.bList = [];
    if (res.status === 1 && res.data !== null) {
      this.bList=res?.data?.items;
      console.log('Inside intBetHistory this.bList:' + JSON.stringify(this.bList));
    }else{
     // this.bList = null;
    }
    this.cdr.detectChanges();
    //this.spinner.hide();
    this.showloader=false;
  }
  getProfileData() {
    this.showloader=true;
    this.service.getUserProfile().subscribe((res) => {
      if (res.status === 1) {
        this.showloader=false;
        const data=this.authservice.stringDecryption(res.data);
        this.profileData = data;
        console.log('Inside getProfileData:' + JSON.stringify(this.profileData));
      }
      this.cdr.detectChanges();
    });
  }
  filters(search: string) {
    this.fType = search;
    this.filter.isFirst = 0;
    console.log('Inside filters of current bets component');
    switch (search) {
        case 'today':
            this.filter.start_date = moment().format('YYYY-MM-DD');
            this.filter.end_date = moment().format('YYYY-MM-DD');
            this.setInputDate(this.filter.start_date, this.filter.end_date);
            break;
        case 'yesterday':
            this.filter.end_date = moment().format('YYYY-MM-DD');
            this.filter.start_date = moment().subtract(1, 'd').format('YYYY-MM-DD');
            this.setInputDate(this.filter.start_date, this.filter.end_date);
            break;
        case 'week':
            this.filter.end_date = moment().format('YYYY-MM-DD');
            this.filter.start_date = moment().subtract(7, 'd').format('YYYY-MM-DD');
            this.setInputDate(this.filter.start_date, this.filter.end_date);
            break;
        case 'month':
            this.filter.end_date = moment().format('YYYY-MM-DD');
            this.filter.start_date = moment().subtract(30, 'd').format('YYYY-MM-DD');
            this.setInputDate(this.filter.start_date, this.filter.end_date);
            break;
        case '3_month':
            this.filter.end_date = moment().format('YYYY-MM-DD');
            this.filter.start_date = moment().subtract(90, 'd').format('YYYY-MM-DD');
            this.setInputDate(this.filter.start_date, this.filter.end_date);
            break;
    }
  }

  dfilter(){
    const input1 = document.getElementById('startDate') as HTMLInputElement | null;
    const input2 = document.getElementById('endDate') as HTMLInputElement | null;
    const value1 = input1?.value;
    const value2 = input2?.value;
    this.showloader=true;
    this.filterData = {"start_date":value1,"end_date":value2,"isFirst":1,"cancel":0,"tnp":"xvgqSK1695369397791"};
      this.service.getcasinoBetHistory(this.filterData, 'fancy/casino-bet-history').subscribe((res) => this.intBetHistory(res));
     
      }
  
  setInputDate(sDate: Date, eDate: Date) {
    const data = { 'start': sDate, 'end': eDate }
    console.log('Inside setInputDate of current bets component' + JSON.stringify(data));
    this.dfilter();
  }
  setNewBets(mType:any){
    this.marketType=mType;
     if(mType=='match_odd'){
      this.matchodd=true;
    this.bookmake=false;
    this.fancy=false;
    this.fancy2=false;
    this.casino=false;
  
     }
  else if(mType=='fancy'){
    this.matchodd=false;
    this.bookmake=false;
    this.fancy=true;
    this.fancy2=false;
    this.casino=false;
  
  }
  else if(mType=='fancy2'){
    this.matchodd=false;
    this.bookmake=false;
    this.fancy=false;
    this.fancy2=true;
    this.casino=false;
  }
  else if(mType=='casino'){
    this.matchodd=false;
    this.bookmake=false;
    this.fancy=false;
    this.fancy2=false;
    this.casino=true;
  }
  else if(mType=='bookmaker'){
    this.matchodd=false;
    this.bookmake=true;
    this.fancy=false;
    this.fancy2=false;
    this.casino=false;
  
  }
  else{
  
  }
  /*const input1 = document.getElementById('startDate') as HTMLInputElement | null;
    const input2 = document.getElementById('endDate') as HTMLInputElement | null;
    const value1 = input1?.value;
    const value2 = input2?.value;
    let data;
      data={"start_date":value1,"end_date":value2,"isFirst":1,"cancel":0,"mtype":this.marketType,"tnp":"4k8ZYv1695204235480"};
      this.service.getBetHistory(data, 'fancy/bet-history').subscribe((res) => this.intBetHistory(res));*/
      this.dfilter();
  
  }
  openModel(){
    this.errorMsg='';
     this.form.reset();
         
    this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
  }
  change(){
    this.errorMsg=''
    const input1 = document.getElementById('newPassword') as HTMLInputElement | null;
      const input2 = document.getElementById('newPasswordConfirm') as HTMLInputElement | null;
      const input3 = document.getElementById('changePassword') as HTMLInputElement | null;
      const value1 = input1?.value;
      const value2 = input2?.value;
      const value3 = input3?.value;
      const data={"oldpassword":value3,"password":value1,"cpassword":value2,"tnp":"FFOPxa1695624695056"}
    if (value1 != '' &&  value2 != '' && value3!='' && (value1==value2)) {
      this.authservice.changePassword(data).subscribe((res) => {
        if (res.status === 1) {
          this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
        }
        else{
          this.errorMsg= res?.message;
        }

      });
    }
    else{
      this.errorMsg='please enter valid data';
    }

  }
}
