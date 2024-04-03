import {Component,ChangeDetectorRef, OnInit, Injector} from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import {AccountStatementList, AccountStatementObj, AccountStatementBetList, AccountStatementBetObj} from 'src/app/shared/models/account';
import {FormGroup, Validators, FormBuilder, AbstractControl, ValidationErrors} from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-my-bets',
  templateUrl: './my-bets.component.html',
  styleUrls: ['./my-bets.component.scss']
})
export class MyBetsComponent {
  form: FormGroup;
  public liveBetList: any;
  marketType:string='match_odd';
  matchodd:boolean=true;
  bookmake:boolean=false;
  public errorMsg: string = '';
  fancy:boolean=false;
  fancy2:boolean=false;
  name1='';
  name2='';
  name3='';
  openbetsmodel = 'none';
  casino:boolean=false;

  constructor(private cdr: ChangeDetectorRef,
    private service: AccountService,
    private authservice: AuthService,
    private formBuilder: FormBuilder,
    private router: Router,
    private env: EnvService) {
    
  }

  ngOnInit(): void {
    this.getLiveBet();
    this.createForm();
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

  getLiveBet() {
    this.service.getLiveBets({"mtype":this.marketType}).subscribe((res) => {
      if (res.status === 1) {
        this.liveBetList = res.data;
        console.log('this.liveBetList:' + JSON.stringify(this.liveBetList));
      }
      //this.spinner.hide();
      this.cdr.detectChanges();
    });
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
      data = {"type":"2","start":value1,"end":value2,"ftype":"","mtype":this.marketType,"page":1};*/
      this.service.getLiveBets({"mtype":this.marketType}).subscribe((res) => {
        if (res.status === 1) {
          this.liveBetList = res.data;
          console.log('this.liveBetList:' + JSON.stringify(this.liveBetList));
        }
        //this.spinner.hide();
        this.cdr.detectChanges();
      });
  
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
