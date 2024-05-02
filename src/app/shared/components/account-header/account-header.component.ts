import { Component, ChangeDetectorRef, OnInit, Injector, ViewChild, ElementRef } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { SharedataService } from '../../services/sharedata.service';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { Router } from '@angular/router';
import {SportList, SportListObj} from 'src/app/shared//models/dashboard';
import {FormGroup, Validators, FormBuilder, AbstractControl, ValidationErrors} from '@angular/forms';


@Component({
  selector: 'app-account-header',
  templateUrl: './account-header.component.html',
  styleUrls: ['./account-header.component.scss']
})
export class AccountHeaderComponent {
  public userData: any;
  public userName: string;
  public userBal: any;
  public userExp: any;
  public criCount: any;
  openbetsmodel = 'none';
  form: FormGroup;
  public tenCount: any;
  public errorMsg: string = '';
  public fotCount: any;
  public CommentData: any;
  public logoUrl: string;
  public sList: SportList[] = [];
  public interval300: any;
  public hideacc =true;
  public showacc =false;
  public toggleSidebar = false;
  constructor(private auth: AuthService,
    public commonService: SharedataService,
    private env: EnvService,
    private service: AccountService,
    private formBuilder: FormBuilder,
    private cdr: ChangeDetectorRef,
    public router:Router,
  ) {
    this.logoUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).logo;
    if (this.getTokenId()) {
      this.getUserData();
      this.interval300 = setInterval(() => {
        this.getUserData();
      }, 5000)
    }
  }
  ngOnInit() {
  this.getlandingEvent();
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
 
  getTokenId() {
    let ROYALTOKEN_KEY: any = localStorage.getItem('ROYALTOKEN_KEY');
    return JSON.parse(ROYALTOKEN_KEY)?.token;
  }
  getUserData() {
    this.auth.headerCall().subscribe((res) => {
      if (res.status === 1) {
        const data = this.auth.stringDecryption(res.data);
        this.userData = data?.balance;
        this.userName = data?.userName;
        this.userBal=(+data?.balance?.balance).toFixed(2);
        this.userExp=(+data?.balance?.expose).toFixed(2);
        //console.log('Inside getUserData data:' + JSON.stringify(data));
        this.CommentData = data.globalCommentary;
        if (this.interval300) {
        // window.localStorage.setItem('lastActiveDate', new Date().toISOString());
        }
      }
    });

  }
  ngOnDestroy(){
    clearInterval(this.interval300);
  }
  logout(){
    this.auth.logout().subscribe((res) => {
      this.router.navigate(['/']);
    });
  }
  showhideacc(){
    this.hideacc = !this.hideacc;
this.showacc= !this.showacc;
  }
  openModel(){
    this.errorMsg='';
     this.form.reset();
     this.showacc= false;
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
      this.auth.changePassword(data).subscribe((res) => {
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
  openNav() {
    this.toggleSidebar = true;
    (<HTMLInputElement>document.getElementById("mySidenav")).style.width = "250px";
  }

  closeNav() {
    this.toggleSidebar = false;
    (<HTMLInputElement>document.getElementById("mySidenav")).style.width = "0";
  }
  onClickedOutside(e:any) {
    //console.log('Inside onClickedOutside');
    if(e?.target?.id!== 'sidenav' ){
    this.toggleSidebar = false;
    (<HTMLInputElement>document.getElementById("mySidenav")).style.width = "0";
    }
  }
  onClickedOutsideAcc(e:any){
    if(e?.target?.id!== 'accountPopup' ){
       this.hideacc =true;
  this.showacc =false;
    //  (<HTMLInputElement>document.getElementById("mySidenav")).style.width = "0";
      }
  }
  getlandingEvent(){
    this.auth.getLandingEventDetail('').subscribe((res) => {
      const data= this.auth.stringDecryption(res.responseData_array);
      const data1=this.auth.stringDecryption(res.data);
      //console.log('data1:' + JSON.stringify(data1));
      for (const data of data1) {
        const cData = new SportListObj(data);
          if(data.sport_slug=='cricket'){
           this.criCount= data?.in_play_count
          }
          else if(data.sport_slug=='tennis'){
            this.tenCount= data?.in_play_count
          }
          else if(data.sport_slug=='football'){
            this.fotCount= data?.in_play_count
          }
          else{

          }
        this.sList.push(cData);
      }
      
      this.cdr.detectChanges();
      //this.showloader=false;
    });
    
  }
}
