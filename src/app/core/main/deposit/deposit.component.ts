import {Component, OnInit, ChangeDetectorRef,Injector } from '@angular/core';
import {FormGroup, Validators, FormBuilder} from '@angular/forms';
import { AccountService } from 'src/app/shared/services/account.service';
import { ClipboardService } from 'ngx-clipboard'
import { EnvService } from 'src/app/shared/services/env.service';
import {Router} from '@angular/router';
@Component({
  selector: 'app-deposit',
  templateUrl: './deposit.component.html',
  styleUrls: ['./deposit.component.scss']
})
export class DepositComponent {
  public form: FormGroup;
  public frm: FormGroup;
  public user: any;
  public Ttype: string;
  public isutr: any=0;
  public slug: string;
  public default_account_id: string;
  public bankNam: string;
  public branchNam: string;
  public errorMsg: string;
  public isSubmit: boolean = false;
  isActiveAcc=false;
  isUni_Pay=true;
  isActivefield=false;
  public payNum: Number=1;
  isActiveform=false;
  isActivemob=false;
  filename : string = '';
  isActiveImg=false;
  public bAList: any[];
  public mList: any[];
  public cList: any[];
  public qrUrl: string;
  selectedFile:any = null;
  public minAm: Number;
  public maxAm: Number;
  constructor(inj: Injector,public router: Router,private cdref: ChangeDetectorRef,private formBuilder: FormBuilder,private service:AccountService,
    private clipboard: ClipboardService,private env: EnvService) {
    //super(inj);
    //this.loader = this.env.themeDefaultSetting(this.env.CURRANT_THEME).loader;
    const body = document.getElementsByTagName('body')[0];
    body.classList.remove('right-bar-enabled');
    this.createForm();
    this.getAccountDetail();
   
    
   }
   ngOnInit(): void {
    //this.getUserData();
    //this.toggle();
  }
   createForm() {
    this.frm = this.formBuilder.group({
      accNo: ['', [Validators.required]],
      ifsccode: ['', [Validators.required]],
      accName: ['', [Validators.required]],
      UPIID: ['', [Validators.required]],
      bname:['', [Validators.required]],
      brName:['', [Validators.required]],
      //recaptcha: ['']
    });
    this.form = this.formBuilder.group({
      utrNo: ['', [Validators.required,
        Validators.minLength(12),
        Validators.maxLength(12),
       Validators.pattern('^-?[0-9]\\d*(\\.\\d{1,2})?$')
      ]],
      file: [null],
      selAcc: [''],
      sendName: [''],
      recName: [''],
      Amount: ['', [Validators.required,Validators.min(100),Validators.max(100000)]],
      systemId: ['', [Validators.required]],
      //recaptcha: ['']
    });  
    const sysDt = this.env.themeDefaultSetting(this.env.CURRANT_THEME);
    this.form.patchValue({
      systemId: sysDt.operatorId
    });
  }
  /*copy(textToCopy: string) {
    this.clipboard.copy(textToCopy);
}*/
  uploadFile(event:any) {
    this.selectedFile = event.target.files[0];
    //console.log(this.selectedFile);

  }
  getAccountDetail(){ 
    let type=1;
   this.service.getBankDetail(type).subscribe((res) => {
     this.onSuccessB(res);
     })
 }
 onSuccessB(res:any){
  if (res.status === 1 && res.data !== null) {
    this.cList=[];
    this.user= res.data;
    this.cList=res.data;
    this.cdref.detectChanges();
    this.Ttype='';
    this.slug='';
    this.default_account_id='';
    this.bankNam='';
    this.branchNam='';
    this.mList=[];
    for (const data1 of res.data) {
      if(data1.slug==='imps')
        {
          this.isActiveAcc=true;
          this.isActivefield=true;
          this.isActiveform=false;
          this.isActivemob=false;
          this.isActiveImg=false;
          this.isUni_Pay=false;
          this.frm.controls["accName"].setValue(data1.account_name); 
          this.frm.controls["accNo"].setValue(data1.account_number);
          this.frm.controls["ifsccode"].setValue(data1.ifsc_code);   
       this.Ttype =data1.name;
       this.slug=data1.slug;
       this.default_account_id=data1.default_account_id;
       this.mList=data1.users;
       this.bAList=data1.bank_accounts;
       this.minAm=data1?.min_limit;
         this.maxAm=data1?.max_limit;
        }
        else if(data1.slug == 'bank-transfer'){
          this.isActivefield=false;
          this.isActiveform=true;
          this.isActiveAcc=true;
          this.isActivemob=true;
          this.isActiveImg=false;
          this.isUni_Pay=false;
          this.frm.controls["accName"].setValue(data1.account_name);
          this.frm.controls["UPIID"].setValue(data1.account_number);
          this.frm.controls["accNo"].setValue(data1.account_number);
          this.frm.controls["ifsccode"].setValue(data1.ifsc_code);
          this.frm.controls["bname"].setValue(data1.bank_name);
          this.frm.controls["brName"].setValue(data1.branch_name);
          this.Ttype=data1.name;
          this.slug=data1.slug;
          this.default_account_id=data1.default_account_id;
         this.mList=data1.users;
         this.bAList=data1.bank_accounts;
         this.minAm=data1?.min_limit;
         this.maxAm=data1?.max_limit;

        }
       else if(data1.slug==='upi-pay')
        {
          this.slug=data1.slug;
        }
        else if(data1.slug==='qr-code')
        {
    this.isActiveAcc=false;
    this.isActivefield=false;
    this.isActiveform=false;
    this.isActivemob=false;
    this.isActiveImg=true;
    this.isUni_Pay=false;
    this.qrUrl='https://adminapi.panelss.com/' + data1.bank_accounts[0].image;
    this.minAm=data1?.min_limit;
         this.maxAm=data1?.max_limit;
        }
        else if(data1.slug==='eazy-pe')
        {
          this.slug=data1.slug;
        }   
        else{
          this.isActivefield=false;
          this.isActiveform=false;
          this.isActiveAcc=true;
          this.isActivemob=true;
          this.isActiveImg=false;
          this.isUni_Pay=false;
          this.frm.controls["accName"].setValue(data1.account_name);
          this.frm.controls["UPIID"].setValue(data1.account_number);
          this.frm.controls["accNo"].setValue(data1.account_number);
          this.frm.controls["ifsccode"].setValue(data1.ifsc_code);
          this.frm.controls["bname"].setValue(data1.bank_name);
          this.frm.controls["brName"].setValue(data1.branch_name);
          this.Ttype=data1.name;
          this.slug=data1.slug;
          this.default_account_id=data1.default_account_id;
         this.mList=data1.users;
         this.bAList=data1.bank_accounts;
         this.minAm=data1?.min_limit;
         this.maxAm=data1?.max_limit;
          }
    }
    //this.minAm=res?.transaction_limit?.Deposit?.Min_amount;
    //this.maxAm=res?.transaction_limit?.Deposit?.Max_amount;
    this.cdref.detectChanges();
  }  
 }

 toggle(){
  this.form.controls['utrNo'].reset();
  this.form.controls['utrNo'].disable();
  this.form.controls['file'].enable();
  this.isutr=0;
}

toggle1(){
  this.form.controls['utrNo'].enable();
  this.form.controls['file'].reset();
  this.form.controls['file'].disable();
  this.isutr=1;
  this.filename = '';
}
 getDataList(type:any){
  console.log('Inside getDataList of deposit component value of type is:' + type);
  this.frm.reset();
  this.mList=[];
  this.errorMsg = '';
  this.Ttype='';
  this.slug='';
  this.default_account_id='';
  this.payNum=1;
  if(type == 'imps'){
    this.isActiveAcc=true;
   this.isActivefield=true;
   this.isActiveform=false;
   this.isActivemob=false;
   this.isActiveImg=false;
   this.isUni_Pay=false;
   console.log('Inside if statement getDataList of deposit component');
  }
  else if(type == 'bank-transfer'){
    this.isActiveAcc=true;
    this.isActivefield=false;
    this.isActiveform=true;
    this.isActivemob=true;
    this.isActiveImg=false;
    this.isUni_Pay=false;
  }
  else if(type == 'qr-code'){
    this.isActiveAcc=false;
    this.isActivefield=false;
    this.isActiveform=false;
    this.isActivemob=false;
    this.isActiveImg=true;
    this.isUni_Pay=false;
  }
  else if(type == 'upi-pay'){
    this.isActiveAcc=false;
    this.isActivefield=false;
    this.isActiveform=false;
    this.isActivemob=false;
    this.isActiveImg=false;
    this.isUni_Pay=true;
  }
  else if(type == 'eazy-pe'){
    this.isActiveAcc=false;
    this.isActivefield=false;
    this.isActiveform=false;
    this.isActivemob=false;
    this.isActiveImg=false;
    this.isUni_Pay=true;
  }
  else{
    this.isActiveAcc=true;
    this.isActivefield=false;
    this.isActiveform=false;
    this.isActivemob=true;
    this.isActiveImg=false;
    this.isUni_Pay=false;
    }
  for (const data1 of this.user) {
    if(data1.slug===type)
    {
      this.frm.controls["accName"].setValue(data1.account_name);
      this.frm.controls["UPIID"].setValue(data1.account_number);
      this.frm.controls["accNo"].setValue(data1.account_number);
      this.frm.controls["ifsccode"].setValue(data1.ifsc_code);
      this.frm.controls["bname"].setValue(data1.bank_name);
      this.frm.controls["brName"].setValue(data1.branch_name);
      this.Ttype=data1.name;
      this.slug=data1.slug;
      this.default_account_id=data1.default_account_id;
     //this.bankNam=data1.bank_name;
     //this.branchNam=data1.branch_name;
     this.mList=data1.users;
     this.bAList=data1.bank_accounts;
     this.qrUrl= 'https://adminapi.panelss.com/' + data1.bank_accounts[0].image;
     this.minAm=data1?.min_limit;
         this.maxAm=data1?.max_limit;
    // console.log('Inside getDataList of deposit component value of this.bAList is:' + JSON.stringify(this.bAList));
     //console.log('Inside getDataList of deposit component value of this.name is:' +this.name+ ' this.AccNo:' +this.AccNo+' this.IfscCode:'+ this.IfscCode + 'this.bankNam is:' + this.bankNam+' this.branchNam:'+ this.branchNam );
     //console.log('Inside getDataList of deposit component value of this.mList is:' + JSON.stringify(this.mList));
    }
  }


}
private generateRandom(length:any) {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}
storeAccountDetail(){
  //console.log('Inside getDataList of this.slug:' + this.slug);
  this.isSubmit = true;
  this.errorMsg = ''; 
  const data:any=this.getFormData();

  const payload = new FormData();
  for(let key in data){
    payload.append(key, JSON.stringify(data[key]))
  }
  if(this.selectedFile!= null){
    //console.log('this.selectedFile:');
    //console.log(this.selectedFile);
    payload.append('input_img', this.selectedFile, this.selectedFile.name);
    this.isutr=0;
   }
  payload.append('tnp', this.generateRandom(6));
  console.log('this.isutr:' + payload);
    //if((this.isutr===0 || this.form.controls['utrNo'].value!=null && this.form.controls['utrNo'].value!='') && (this.form.controls['Amount'].value!='' && this.form.controls['Amount'].value!=null)){
    if( this.form.valid){
  this.service.depositAmount(payload).subscribe((res:any) => {
    this.isSubmit = false;
     this.onSuccess(res);
     })
    }
    else if(this.form.controls['Amount'].value==''){
      this.errorMsg = 'please enter amount';  
    }
    /*else if(this.form.controls['utrNo'].value=='' || this.form.controls['utrNo'].value==null){
      this.errorMsg = 'please enter utr number';  
    }*/
    else{
      this.errorMsg = 'please enter UTR Number'; 
    }
   }
   onSuccess(res:any){
    this.errorMsg = '';
    if (res.status === 1 && res.data !== null) {
      this.form.reset();
      //this.alert.success(res.success.message);
      this.router.navigate(['/']);
      //location.reload();
    }
     else if(res.status === 0){
      this.errorMsg = res.error.message;
     }  
     else{

     }
   }

   getFormData() {
    const data = this.form.value;
    const data0 = this.frm.value;
    const data1=({
  transaction_type:this.Ttype,
  account_number:data0.accNo,
  account_name:data0.accName,
  ifsc_code: data0.ifsccode,
  utr_number:data.utrNo,
  is_utr:this.isutr,
  sender_name: data.sendName,
  receiver_name: data.recName,
  select_account:data.selAcc,
  amount:data.Amount,
  slug:this.slug,  
  default_account_id: this.default_account_id, 
    });
    //console.log('Inside getFormData of signup component value of res is:' + JSON.stringify(data1));
    return data1;
  }
  get frmfile() {
    return this.form.get('file');
  }
  get frmutrNo() {
    return this.form.get('utrNo');
  }
  get frmAmount() {
    return this.form.get('Amount');
  }
  get fval() {
    return this.form.controls;
  }


}
