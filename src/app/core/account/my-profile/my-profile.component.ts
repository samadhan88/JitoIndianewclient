import { ChangeDetectorRef,Component } from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import {FormGroup, Validators, FormBuilder, AbstractControl, ValidationErrors} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss']
})
export class MyProfileComponent {
  form: FormGroup;
  public profileData: any;
  openbetsmodel = 'none';
  name1='';
  name2='';
  name3='';
  public errorMsg: string = '';
  showloader:boolean=false;
  constructor(
    
    private cdr: ChangeDetectorRef,
    private service: AccountService,
    private authservice: AuthService,
    private formBuilder: FormBuilder,
    private router: Router,
    private env: EnvService) {
    //this.createForm();
  }

  ngOnInit() {
    this.showloader=true;
  this.getProfileData();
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

  getProfileData() {
    this.errorMsg='';
    this.service.getUserProfile().subscribe((res) => {
      if (res.status === 1) {
        const data=this.authservice.stringDecryption(res.data);
        this.profileData = data;
        console.log('Inside getProfileData:' + JSON.stringify(this.profileData));
      }
      this.cdr.detectChanges();
      this.showloader=false;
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
