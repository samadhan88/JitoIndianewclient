import {Component, OnInit,ChangeDetectorRef,
  Injector,
  Inject,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  Renderer2, } from '@angular/core';
  import {FormGroup, Validators, FormBuilder} from '@angular/forms';
  import {Router} from '@angular/router';
  import { AccountService } from 'src/app/shared/services/account.service';
  import { AuthService } from 'src/app/shared/services/auth.service';
  interface listData {
    id: string;
    date: string;
    description: string;
    requestType: string;
    requestMethod: string;
    utrNo: string;
    amount: string;
     status: string;
    remark: string;
    accountName: string;
    isUtr:string
    accountNumber: string;
    imageName:string;
    Ifsc: string;
    Sender: string;
    selectAcc: string;
    Receiver: string;
  }
  
  // tslint:disable-next-line:class-name
  class listDataObj implements listData {
    id: string;
    date: string;
    description: string;
    requestType: string;
    requestMethod: string;
    utrNo: string;
    isUtr:string
    amount: string;
     status: string;
    remark: string;
    accountName: string;
    imageName:string;
    accountNumber: string;
    Ifsc: string;
    Sender: string;
    selectAcc: string;
    Receiver: string;
  }

@Component({
  selector: 'app-request-status',
  templateUrl: './request-status.component.html',
  styleUrls: ['./request-status.component.scss']
})
export class RequestStatusComponent {
  public title: string = 'Request Status'; 
  openreqdetailmodel='none';
  changePassmodel='none'
  errorMsg='';
  form: FormGroup;
  imagepopUp='none';
  public filterData: object;
  public isFirst: number = 1;
  public filter: any;             
  public pageNo: number = 1;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
  public  aList:any[];
  public  mList:any[];
  imageSrc:any;  
  imageAlt:any;
  public reqParam: any;
  constructor(public router: Router,private cdref: ChangeDetectorRef,private service: AccountService,private formBuilder: FormBuilder,private authservice: AuthService) { 
    
    const body = document.getElementsByTagName('body')[0];
    body.classList.remove('right-bar-enabled');
    //this.reqParam = this.activatedRoute.snapshot;    
  }

  ngOnInit(): void {                            
    this.getRequestDetails();
    /*if(this.reqParam.queryParams.msg!=''){
     //this.openDialog(); 
    }*/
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

  getRequestDetails(){
    this.filterData={"start_date":"2024-02-05","end_date":"2024-02-05","isFirst":1,"tnp":"2Du8U41707117313522","page":this.pageNo,"limit":"10",};
    //console.log('Inside getRequestDetails of deposit component value of this.cList is:');
    //const data = { 'start_date':null , 'end_date':null };
  //  const data = {"start_date":"2020-10-22 00:00:01","end_date":"2021-10-29 23:59:59"};
    this.service.getRequestDetail(this.filterData).subscribe((res) => {
      this.onSuccessR(res);
      })
  }
  onSuccessR(res:any){
        if (res.status === 1 && res.data !== null) {
          const items = res.data;
          const data: listData[] = [];
             //this.aList=res.data;
             for (const item of items) {
              const cData: listData = new listDataObj();
              cData.id = item.id;
              cData.date = item.created_on;
              cData.description = item.description;
              cData.requestType = item.request_type;
              cData.requestMethod = item.isRequestType;
              cData.utrNo = item.utr_number;
              cData.amount = item.amount;
              if (item.is_accepted===null) {
                cData.status = 'Open';
              } else if (item.is_accepted===1) {
                cData.status = 'Accepted';
              } else {
                cData.status = 'Rejected';
              }
              cData.remark = item.remark;
              cData.accountName = item.account_name;
              cData.accountNumber = item.account_number;
              cData.imageName=item.image_name;
              cData.Ifsc = item.ifsc_code;
              cData.isUtr=item.is_utr;
              cData.Sender = item.sender_name;
              cData.selectAcc = item.bank_detail_id;
              cData.Receiver = item.receiver_name;
    
              data.push(cData);
          }
          this.aList=data;
          this.cdref.detectChanges();
          this.isFirst = 0;
          //console.log('Inside onSuccessR of deposit component value of res is:' + JSON.stringify(this.aList));
        }  
       }
       getPopUpDetails(id:any){   
        this.openreqdetailmodel = this.openreqdetailmodel === 'none' ? 'block' : 'none';
        const data: listData[] = [];
        for (const item of this.aList) {
            if(id===item.id){
          const cData: listData = new listDataObj();
          cData.utrNo = item.utrNo;
          cData.amount = item.amount;
          cData.status= item.status;
          cData.isUtr=item.is_utr;
          cData.accountName = item.accountName;
          cData.accountNumber = item.accountNumber;
          cData.Ifsc = item.Ifsc;
          cData.Sender = item.Sender;
          cData.selectAcc = item.selectAcc;
          cData.Receiver = item.Receiver;
    
          data.push(cData);
        }
      }
      this.mList=data;
    
      }
      closePopUP(){
        this.openreqdetailmodel = this.openreqdetailmodel === 'none' ? 'block' : 'none';
      }
      closeImage(){
        this.imagepopUp = this.imagepopUp === 'none' ? 'block' : 'none';
      }
      openModel(){
        this.errorMsg='';
         this.form.reset();
             
        this.changePassmodel = this.changePassmodel === 'none' ? 'block' : 'none';
      }
      viewImage(url:any){
        console.log('Inside viewImage method url:' + url);
        this.imageSrc = 'https://api.jeetoindia.games/uploads/'+url +'';
        //this.imageSrc = 'https://stagingapi.711bat.com/uploads/'+url +'';
        this.imagepopUp = this.imagepopUp === 'none' ? 'block' : 'none';
              console.log('Inside viewImage method after');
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
          this.authservice.changePassword(data).subscribe((res:any) => {
            if (res.status === 1) {
              this.changePassmodel = this.changePassmodel === 'none' ? 'block' : 'none';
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
      changePage(i:any,type:string) {
        if(type=='next'){
          this.pageNo = this.pageNo + i;
         }
        else{
          this.pageNo = this.pageNo - i;
        }
        this.getRequestDetails();
      }

}
