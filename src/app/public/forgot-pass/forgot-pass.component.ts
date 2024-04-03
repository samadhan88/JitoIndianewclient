import {Component , OnInit,ChangeDetectorRef } from '@angular/core';
import {AbstractControl,FormGroup, Validators, FormBuilder} from '@angular/forms';
import { WindowService } from 'src/app/shared/services/window.service';
import firebase from 'firebase/compat/app';
import '@firebase/auth';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/shared/services/auth.service';
import { EnvService } from 'src/app/shared/services/env.service';
import {SportList, SportListObj} from 'src/app/shared//models/dashboard';
import { environment } from 'src/environments/environment';
import { getAuth, signInWithPhoneNumber } from "firebase/auth";

@Component({
  selector: 'app-forgot-pass',
  templateUrl: './forgot-pass.component.html',
  styleUrls: ['./forgot-pass.component.scss']
})
export class ForgotPassComponent {
  public isSubmit: boolean = false;
  public errorMsg: string;
  public firebaserrorMsg: string;
  public bglogin: string;
  public operatorId: number;
  public frm: FormGroup;
  openbetsmodel = 'none';
  verificationCode: string;
  passType = 'password';
  passType1 = 'password';
  public logoUrl: string;
  public form: FormGroup;
  recaptchaVerifier:firebase.auth.RecaptchaVerifier;
  windowRef: any;
  constructor( private formBuilder: FormBuilder,
    private cdr: ChangeDetectorRef,
    private authService: AuthService,
    private router: Router,
    private win: WindowService,
    private env: EnvService
   ) {
    this.logoUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).logo;
    this.bglogin = this.env.themeDefaultSetting(this.env.CURRANT_THEME).loginbg;
    this.operatorId=this.env.ISENV;
    this.createForm();
  }

  ngOnInit() {
    firebase.initializeApp({apiKey: "AIzaSyDa1WTn4bgzm3pmdwvUAIiSruwjChaPH7o",
    authDomain: "jeetoindia-f0778.firebaseapp.com",
    projectId: "jeetoindia-f0778",
    storageBucket: "jeetoindia-f0778.appspot.com",
    messagingSenderId: "96591011",
    appId: "1:96591011:web:4242f268cf49e4e017f316",
    measurementId: "G-4TE3WGJ6B8"});
    
  }

  ngAfterViewInit() {
    this.windowRef = this.win.windowRef;
    this.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
      size: 'invisible'
    });
    console.log(this.recaptchaVerifier);
  }
  createForm() {
    this.frm = this.formBuilder.group({
      code: ['', Validators.required],
    });

    this.form = this.formBuilder.group({
      username: ['', [Validators.required, Validators.minLength(3), this.removeSpaces]],
      phonenumber: ['', [Validators.required,
        Validators.minLength(4),
        Validators.maxLength(13),
        // Validators.pattern('^((\\+91-?)|0)?[0-9]{10}$')
      ]],
      password : ['', [Validators.required, 
        Validators.minLength(6),
        Validators.maxLength(20),
        this.validatePassword
      ]],
      cpassword: ['', [Validators.required,
        Validators.minLength(6),
        Validators.maxLength(20),
        this.validatePassword
      ]],
      platform: ['web'],
      systemId: ['', [Validators.required]],
      //recaptcha: ['']
    });

    const sysDt = this.env.themeDefaultSetting(this.env.CURRANT_THEME);
    this.form.patchValue({
      systemId: sysDt.operatorId
    });
  }

  signIn(){  
  
    this.isSubmit = true;
    this.errorMsg = '';
    const data = this.form.value;
    data.is_signup=0;
    if (this.form.valid ){
       this.authService.isUserExistNew(data).subscribe(
        res => {
          this.isSubmit = false;
          if (res.status === 0) {
            this.errorMsg = res.message;
            this.cdr.detectChanges();
          } else if (res.code === 200 && res.status === 1 && res.data === null) {
            this.errorMsg = res.message;
            this.cdr.detectChanges();
          } else {
            this.forgotPass();
          }
        },
        error => {
          // console.log(error);
          this.isSubmit = false;
        }
      );
    }
    else{
      this.errorMsg = 'please enter valid data';
    }
  

  }

  forgotPass(){
    this.isSubmit = true;
    this.errorMsg = '';
    const data = this.form.value;
    const appVerifier = this.recaptchaVerifier;
       const phoneNumberString = "+91" + data.phonenumber;

    console.log('Inside signIn of sign up component value of data:' + JSON.stringify(data));
    firebase.auth().signInWithPhoneNumber(phoneNumberString, appVerifier)
      .then( result => {
        this.cdr.detectChanges();
        this.windowRef.confirmationResult = result;
         if(this.windowRef.confirmationResult){
          this.frm.reset();
          console.log('Inside signup');
          this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
         }
        
    })
    .catch(error => this.errorMsg = error.message);
    //this.verifyLoginCode();
  
  }
  verifyLoginCode() {

    this.firebaserrorMsg='';
    const data1 = this.getforgotFormData();
    const frmdata = this.frm.value;
 this.verificationCode = frmdata.code;
  if(this.frm.valid){
 console.log('Inside verifyLoginCode of sign up component value of this.cType:' + JSON.stringify(data1));
 this.windowRef.confirmationResult
               .confirm(this.verificationCode)
               .then( (result:any) => {
                 console.log('successfully Verified:');
                 this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
                  this.authService.forgotpass(data1).subscribe((res) => this.onSuccess(res));

 })
 .catch( (error:any) =>{
   this.firebaserrorMsg = error.message;
   this.cdr.detectChanges();
 } );
}
else{
 this.firebaserrorMsg = 'please enter verification code';
} 

}

validatePassword(control: AbstractControl): { [key: string]: any } | null {
  if (control.value) {
    const regex = /\d+/g;
    const onlyLetters = /[a-zA-Z]/;
    if (control.value !== '' || control.value !== undefined || control.value !== null) {
      if (!control.value.match(regex)) {
        return {passwordInvalid: true};
      }
      if (!control.value.match(onlyLetters)) {
        return {passwordInvalid: true};
      }
    }
    return null;
  }
  return null;
}
removeSpaces(control: AbstractControl) {
  if (control && control.value && (control.value as string).indexOf(' ') >= 0) {
    return {whitespace: true};
  }
  return null;
}

getforgotFormData() {
  const data = this.form.value;
  const data1=({
    username: data.username,
    fullname: data.fullname,
    country:data.dial_code,
    phonenumber: data.phonenumber,
    emailid: data.emailid,
    password: data.password,
    platform: data.platform,
    systemId: data.systemId   
  });
 // console.log('Inside getSignFormData of signup component value of res is:' + JSON.stringify(data1));
  return data1;
}

onSuccess(res:any) {
  this.errorMsg = '';
  
  if (res.status === 1) {
    console.log('Inside onSuccess of login component value of res is:' + JSON.stringify(res));
    this.frm.reset();
    this.router.navigate(['/']);   
    location.reload();
  }
  else{
    this.errorMsg = res.message;  
    this.cdr.detectChanges();
    this.form.reset();
  }
}
openModel(){
  this.errorMsg='';
   this.frm.reset();
       
  this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
}
get fval() {
  return this.form.controls;
}

}
