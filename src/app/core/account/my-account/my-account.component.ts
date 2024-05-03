import { ChangeDetectorRef,Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/shared/services/auth.service';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import {SportList, SportListObj} from 'src/app/shared//models/dashboard';
import {FormGroup, Validators, FormBuilder, AbstractControl, ValidationErrors} from '@angular/forms';

@Component({
  selector: 'app-my-account',
  templateUrl: './my-account.component.html',
  styleUrls: ['./my-account.component.scss']
})
export class MyAccountComponent {
  public profileData: any;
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
  constructor(private authService: AuthService,private router:Router,private service: AccountService,
    private formBuilder: FormBuilder,private cdr: ChangeDetectorRef) {

  }
  ngOnInit() {
    this.getProfileData();
    this.createForm();
    }
    openModel(){
      this.errorMsg='';
       this.form.reset();
       this.showacc= false;
      this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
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
        this.authService.changePassword(data).subscribe((res) => {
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

  logout(){
    this.authService.logout().subscribe((res) => {
      this.router.navigate(['/']);
    });
  }
  getProfileData() {
    this.service.getUserProfile().subscribe((res) => {
      if (res.status === 1) {
        const data=this.authService.stringDecryption(res.data);
        this.profileData = data;
        console.log('Inside getProfileData:' + JSON.stringify(this.profileData));
      }
      this.cdr.detectChanges();
    });
  }

}
