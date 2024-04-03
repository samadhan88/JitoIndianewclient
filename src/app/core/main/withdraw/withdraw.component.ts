import {Component, OnInit,ChangeDetectorRef,Injector } from '@angular/core';
import {FormGroup, Validators, FormBuilder} from '@angular/forms';
import {Router} from '@angular/router';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';

@Component({
  selector: 'app-withdraw',
  templateUrl: './withdraw.component.html',
  styleUrls: ['./withdraw.component.scss']
})
export class WithdrawComponent {
  public form: FormGroup;
  public user: any;
  public errorMsg: string;
  public cList: any[];
  public isSubmit: boolean = false;
  public mList: any[];
  isActivefield=false;
  isActiveform=false;
  isActivemob=false;
  isActivepaytm=false;
  textBoxDisabled = true;
  textBoxDisabled1 = false;
  isUni_Pay=true;
  public uid: Number;
  public Ttype: string;
  public isutr: string='0';
  public slug: string;
  public minAm: Number;
  public maxAm: Number;
  public accNo: string;
  public default_account_id: string;
  public bankNam: string;
  public branchNam: string;
  constructor(inj: Injector,public router: Router,private cdref: ChangeDetectorRef,private formBuilder: FormBuilder,private service:AccountService,
    private env: EnvService) { 
    const body = document.getElementsByTagName('body')[0];
    body.classList.remove('right-bar-enabled');
    this.createForm();
    this.getAccountDetail();
  }
  createForm() {
    this.form = this.formBuilder.group({
      accNo: ['', [Validators.required]],
      ifsccode: ['', [Validators.required]],
      accName: ['', [Validators.required,
                     Validators.pattern('^[a-zA-Z ]+$'),
                     Validators.minLength(3),
                     Validators.maxLength(30),]],
      mobNo: ['', [Validators.required,Validators.pattern('^((\\+91-?)|0)?[0-9]{10}$'),
      Validators.minLength(10),
     Validators.maxLength(13),]],
      payTm: ['', [Validators.required]],
      bankName: ['', [Validators.required,Validators.pattern('^[a-zA-Z ]+$')]],
      brnName: ['', [Validators.required,Validators.pattern('^[a-zA-Z ]+$')]],
     // is_normal: ['', [Validators.required]],
      amount: ['', [Validators.required]],
      systemId: ['', [Validators.required]],
    });  
    const sysDt = this.env.themeDefaultSetting(this.env.CURRANT_THEME);
    this.form.patchValue({
      systemId: sysDt.operatorId
    }); 
  }
  getAccountDetail(){
    let type=2;
    this.service.getBankDetail(type).subscribe((res) => {
      this.onSuccessB(res);
      })
  }
  onSuccessB(res:any){
    this.cList=[];
    
    if (res.status === 1 && res.data !== null) {
      //this.form.reset();
      this.user= res.data;
      this.cList=res.data;
      for (const data1 of this.user) {
        if(data1.slug == 'imps'){
          this.isActivefield=true;
          this.isActiveform=false;
          this.isActivemob=false;
          this.isActivepaytm=false;
          this.isUni_Pay=false;
          this.Ttype=data1.id;
        this.slug=data1.slug;
        this.default_account_id=data1.default_account_id;
       this.mList=data1.users;
         }
         else if(data1.slug == 'bank-transfer'){
           this.isActivefield=false;
           this.isActiveform=true;
           this.isActivemob=true;
           this.isActivepaytm=false;
           this.isUni_Pay=false;
           this.Ttype=data1.id;
        this.slug=data1.slug;
        this.default_account_id=data1.default_account_id;
       this.mList=data1.users;
         }
         else if(data1.slug == 'paytm'){
           this.isActivefield=false;
           this.isActiveform=false;
           this.isActivemob=false;
           this.isActivepaytm=true;
           this.isUni_Pay=false;
           this.Ttype=data1.id;
        this.slug=data1.slug;
        this.default_account_id=data1.default_account_id;
       this.mList=data1.users;
         }
     
         else if(data1.slug == 'upi-pay'){
          this.slug=data1.slug;  
        }
        else if(data1.slug == 'qr-code'){
          
        }
         else{
           this.isActivefield=false;
           this.isActiveform=false;
           this.isActivemob=true;
           this.isActivepaytm=false;
           this.isUni_Pay=false;
           this.Ttype=data1.id;
        this.slug=data1.slug;
        this.default_account_id=data1.default_account_id;
       this.mList=data1.users;
           }
      }
     // console.log('Inside onSuccessB of withdraw component value of this.user is:' + JSON.stringify(this.user));
      // paytm console.log('Inside onSuccessB of deposit component value of res is:' + JSON.stringify(this.user[0]));
      //console.log('Inside onSuccessB of deposit component value of this.user.name is:' + JSON.stringify(this.user[0].name));
      this.minAm=res?.transaction_limit?.Withdraw?.Min_amount;
      this.maxAm=res?.transaction_limit?.Withdraw?.Max_amount;
    }
    this.cdref.detectChanges();  
   }
   getDataList(type:any){
    this.errorMsg = '';
    this.form.reset();
    this.mList=[];
    this.Ttype='';
    this.slug='';
    this.default_account_id='';
    if(type == 'imps'){
     this.isActivefield=true;
     this.isActiveform=false;
     this.isActivemob=false;
     this.isActivepaytm=false;
     this.isUni_Pay=false;
    }
    else if(type == 'bank-transfer'){
      this.isActivefield=false;
      this.isActiveform=true;
      this.isActivemob=true;
      this.isActivepaytm=false;
      this.isUni_Pay=false;
    }
    else if(type == 'paytm'){
      this.isActivefield=false;
      this.isActiveform=false;
      this.isActivemob=false;
      this.isActivepaytm=true;
      this.isUni_Pay=false;
    }

    else if(type == 'upi-pay'){
      this.isActivefield=false;
      this.isActiveform=false;
      this.isActivemob=false;
      this.isActivepaytm=false;
      this.isUni_Pay=true;
    }

    else{
      this.isActivefield=false;
      this.isActiveform=false;
      this.isActivemob=true;
      this.isActivepaytm=false;
      this.isUni_Pay=false;
      }
    for (const data1 of this.user) {
      if(data1.slug===type)
      {
        this.Ttype=data1.id;
        this.slug=data1.slug;
        this.default_account_id=data1.default_account_id;
       this.mList=data1.users;
      }
    }


  }
  withdrawAmount(){
    this.errorMsg = '';
    this.isSubmit = true;
    const data=this.getFormData();

    this.service.withdrawAmount(data).subscribe((res) => {
      this.isSubmit = false;
       this.onSuccess(res);
       })
  }
  onSuccess(res:any){
    this.errorMsg = '';
    if (res.status === 1 && res.data !== null) {
      this.form.reset();
      //this.spinner.hide();
      //this.alert.success(res.success.message);
      this.router.navigate(['/']);
      //location.reload();
    }
    else if(res.status === 0){
      //this.spinner.hide();
      this.errorMsg= res.error.message;
      this.cdref.detectChanges();
    } 
    else{

    } 
   }
   getFormData() {
    const data = this.form.value;
    if(this.slug==='imps'){
     this.accNo=data.accNo;
    }
    else if(this.slug==='paytm'){
      this.accNo=data.payTm;
       }
    else{
      this.accNo=data.mobNo;
       }
  const data1=({
  //transaction_type:"4",
  transaction_type:this.Ttype,
  account_number: this.accNo,
  account_name:data.accName,
  ifsc_code: data.ifsccode,
  default_account_id:'1',
  amount:data.amount,
  //slug:"imps",
  slug:this.slug,
  //is_normal:data.utrNo,    
    });
    return data1;
  }
  get fval() {
    return this.form.controls;
  }
     
}
