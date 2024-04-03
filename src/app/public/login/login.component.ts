import { ChangeDetectorRef, Component } from '@angular/core';
import {FormGroup, Validators, FormBuilder,AbstractControl} from '@angular/forms';
import { Router } from '@angular/router';
import * as CryptoJS from 'crypto-js';
import { AuthService } from 'src/app/shared/services/auth.service';
import { EnvService } from 'src/app/shared/services/env.service';
import {SportList, SportListObj} from 'src/app/shared//models/dashboard';
import { WindowService } from 'src/app/shared/services/window.service';
import firebase from 'firebase/compat/app';
import { environment } from 'src/environments/environment';

import { getAuth, signInWithPhoneNumber } from "firebase/auth";

declare var $:any;
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  public login_form: any;
  validCode: number = 1;
  public isSubmit: boolean = false;
  public form2: FormGroup;
  public form1: FormGroup;
  public firebaserrorMsg: string;
  public cType: string='';
  openbetsmodel = 'none';
  public frm: FormGroup;
  public errorMsg: string = '';
  public logoUrl: string;
  recaptchaVerifier:firebase.auth.RecaptchaVerifier;
  windowRef: any;
  checkveri: boolean=false;
  public FbUrl: string;
  public infoEmail: string;
  public RegiserrorMsg: string;
  verificationCode: string;
  public isRSubmit: boolean = false;
  public whUrl: string;
  public bglogin: string;
  public operatorId: number;
  public reCaptchVal: number = 0;
  
  public sList: SportList[] = [];
  passType = 'password';
  constructor(
    private formBuilder: FormBuilder,
    private cdr: ChangeDetectorRef,
    private authService: AuthService,
    private router: Router,
    private win: WindowService,
    private env: EnvService) {
      this.logoUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).logo;
      this.bglogin = this.env.themeDefaultSetting(this.env.CURRANT_THEME).loginbg;
      this.FbUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).fbLink;
      this.whUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).whLink;
      this.infoEmail = this.env.themeDefaultSetting(this.env.CURRANT_THEME).infoEmail;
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
    //this.getlandingEvent();
    
  }
  ngAfterViewInit() {
    this.windowRef = this.win.windowRef;
    this.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
      size: 'invisible'
    });
    console.log(this.recaptchaVerifier);
  }
  createForm() {
    this.login_form = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      code: ['', [Validators.required]],
      platform: ['web'],
      systemId: ['', [Validators.required]],
      recaptcha: ['']
    });
    this.validCode = Math.floor(1000 + Math.random() * 9000);
    const sysDt = this.env.themeDefaultSetting(this.env.CURRANT_THEME);
    this.login_form.patchValue({
      systemId: sysDt.operatorId
    });
    this.frm = this.formBuilder.group({
      code: ['', Validators.required],
    });

    this.form2 = this.formBuilder.group({
      username: ['', [Validators.required, Validators.minLength(3), this.removeSpaces]],
      fullname: ['', [Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30),
        Validators.pattern('^[a-zA-Z ]+$')
      ]],
      phonenumber: ['', [Validators.required,
        Validators.minLength(4),
        Validators.maxLength(13),
        // Validators.pattern('^((\\+91-?)|0)?[0-9]{10}$')
      ]],
      dial_code: ['+91', [Validators.required]],
      //country: ['', [Validators.required]],
      emailid: ['', [Validators.required, Validators.email, Validators.pattern('^^(\\d{10}|\\w+([\\.-]?\\w+)*@\\w+([\\.-]?\\w+)*(\\.\\w{2,3}))$')]],
      password: ['', [Validators.required,
        Validators.minLength(6),
        Validators.maxLength(20),
        this.validatePassword
      ]],
      platform: ['web'],
      systemId: ['', [Validators.required]],
      recaptcha: ['']
    });
    this.form1 = this.formBuilder.group({
      username: ['', [Validators.required, Validators.minLength(3), this.removeSpaces]],
      phonenumber: ['', [Validators.required,
        Validators.minLength(4),
        Validators.maxLength(13),
        // Validators.pattern('^((\\+91-?)|0)?[0-9]{10}$')
      ]],
      password: ['', [Validators.required,
        Validators.minLength(6),
        Validators.maxLength(20),
        this.validatePassword
      ]],
      cpassword: ['', [Validators.required,
        Validators.minLength(6),
        Validators.maxLength(20),
        this.validatePassword
      ]],
      dial_code: ['+91', [Validators.required]],
      platform: ['web'],
      systemId: ['', [Validators.required]],
      recaptcha: ['']
    });
  }

  submitLoginMob() {
    this.errorMsg = '';
    this.isSubmit = true;
    const data = this.login_form.value;
    console.log('Inside submitLoginMob data:' + JSON.stringify(data));
    var key = CryptoJS.enc.Hex.parse('0123456789abcdef0123456789abcdef');
    var iv = CryptoJS.enc.Hex.parse('abcdef9876543210abcdef9876543210');
    
    var encrypted = this.authService.stringEncryption(data);
    const data1 = { id: encrypted };
    if (this.login_form.valid && this.validCode == data.code) {
      this.authService.login(data1).subscribe(
        (res: any) => {
          this.isSubmit = false;
          if (res.code === 401 && res.status === 0) {
            this.errorMsg = res.message;
            this.cdr.detectChanges();
            this.getCaptchaCode();
          } else if (res.code === 200 && res.status === 1 && res.data === null) {
            this.errorMsg = res.message;
            this.cdr.detectChanges();
            this.getCaptchaCode();
          } else {
            this.router.navigate(['/']);
            // location.reload();
          }
        },
        (error: any) => {
          this.isSubmit = false;
        }
      );
    } else if (!this.reCaptchVal) {
      this.errorMsg = 'Please Enter Valid Data ..';
      this.isSubmit = false;
    }
  }

  getCaptchaCode() {
    this.authService.recaptchaCode().subscribe((res: any) => {
      const data = this.authService.stringDecryption(res.data);
      this.login_form.patchValue({
        recaptcha: data.captcha
      });

    });
  }
  getlandingEvent(){
    this.authService.getLandingEventDetail('').subscribe((res) => {
      const data= this.authService.stringDecryption(res.responseData_array);
      const data1=this.authService.stringDecryption(res.data);
      for (const data of data1) {
        const cData = new SportListObj(data);
        this.sList.push(cData);
      }
      this.cdr.detectChanges();
    });
  }
  signUp(){
    this.RegiserrorMsg = '';
    this.isRSubmit = true;
    //const data = this.form2.value;
    const appVerifier = this.recaptchaVerifier;
    const auth = getAuth();
       const phoneNumberString ='+919307530572';
       console.log('phoneNumberString:' + phoneNumberString);
       console.log( appVerifier);
       firebase.auth().signInWithPhoneNumber(phoneNumberString, appVerifier)
      .then( result => {
       // this.router.navigate(['/auth/verify/'+ confirmationResult]);
        // SMS sent. Prompt user to type the code from the message, then sign the
        // user in with confirmationResult.confirm(code).{"verificationId":"AJOnW4TMAK2Hbar34KW5unnwpY42463827bFnB7z1eUz4lH04vYLVnEPf9bTXiq35a5u0aE5jjcF-IE7wQy8-8egp-d0XcNECDyp-m1TX1A4pu-dKPyvjlZxeKK8lzTp5BDYw8pExfOJ1_DXMFrH1jhS_W7NMiIKtMRtTHTnacapPexAoDhMEEGEkE2ICP7xQR0LX-gRn5s6QiFZn84zvrVCAUaFUQQ6aA"}
        this.isRSubmit = false;
        this.cdr.detectChanges();
        this.windowRef.confirmationResult = result;
         if(this.windowRef.confirmationResult){
          this.frm.reset();
          //this.closebutton.nativeElement.click();
          console.log('Inside signup');
          this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
      $('.clear-settlement').modal('show');
      $('body').removeClass('modal-open');
         }
        
    })
    .catch(error =>{
      this.RegiserrorMsg = error.message;
      this.cdr.detectChanges();
    } );
  }

  verifyLoginCode() {

    /*this.firebaserrorMsg='';
    const frmdata = this.frm.value;
    const data1 = this.getSignFormData();
       const data2 = this.getForgotFormData();
    if(this.cType=='Register'){
      this.form2.reset();
    }
else if(this.cType=='forgotPass'){
this.form1.reset();
     }
 else{

     }
 this.verificationCode = frmdata.code;
  if(this.frm.valid){
 console.log('Inside verifyLoginCode of sign up component value of this.cType:' + this.verificationCode);
 this.windowRef.confirmationResult
               .confirm(this.verificationCode)
               .then( (result:any) => {
                 console.log('successfully Verified:');
                 this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
                 if(this.cType=='Register'){
                  this.authService.SignUp(data1).subscribe((res) => this.onSuccess(res));
                  this.form2.reset();
                }
                else if(this.cType=='forgotPass'){
                  this.authService.forgotpass(data2).subscribe((res) => this.onSuccess(res));
                  this.form1.reset();
                }
                else{

                }

 })
 .catch( (error:any) =>{
   this.firebaserrorMsg = error.message;
   this.cdr.detectChanges();
 } );
}
else{
 this.firebaserrorMsg = 'please enter verification code';
} */
const data1 = this.getSignFormData();
this.authService.SignUp(data1).subscribe((res) => this.onSuccess(res));

}

removeSpaces(control: AbstractControl) {
  if (control && control.value && (control.value as string).indexOf(' ') >= 0) {
    return {whitespace: true};
  }
  return null;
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

openModel(){
  this.errorMsg='';
   this.frm.reset();
       
  this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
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
    this.errorMsg = res.error.message;  
    this.cdr.detectChanges();
    this.form2.reset();
  }
}

getSignFormData() {
  //const data = this.form2.value;
  const data = {
    username: 'teeto4',
    fullname: 'teeto4 India client',
    dial_code: '+91',
    phonenumber: '8600163884',
    emailid: 'teeto4@gmail.com',
    password: 'teeto4@123',
    platform: 'web',
    systemId: '1',
  };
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
getForgotFormData() {
  const data = this.form1.value;
  const data1=({
    username: data.username,
    phonenumber:data.phonenumber,
    password: data.password,   
    cpassword:data.cpassword
  });
  //console.log('Inside getForgotFormData of signup component value of res is:' + JSON.stringify(data1));
  return data1;
}
}
