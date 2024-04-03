import {Component,ChangeDetectorRef, OnInit, Injector} from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import {AccountStatementList, AccountStatementObj, AccountStatementBetList, AccountStatementBetObj} from 'src/app/shared/models/account';
import { Router } from '@angular/router';
import {FormGroup, Validators, FormBuilder, AbstractControl, ValidationErrors} from '@angular/forms';
import * as moment from 'moment'; // Momentjs
declare var $: any;

@Component({
  selector: 'app-bets-history',
  templateUrl: './bets-history.component.html',
  styleUrls: ['./bets-history.component.scss']
})
export class BetsHistoryComponent {
  form: FormGroup;
  public liveBetList: any;
  public filterData: object;
  public bList: AccountStatementBetList[];
  public filter: any = {};
  public fType: string;
  marketType:string='match_odd';
  matchodd:boolean=true;
  bookmake:boolean=false;
  fancy:boolean=false;
  name1='';
  public errorMsg: string = '';
  name2='';
  name3='';
  openbetsmodel = 'none';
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
    this.createForm();
  }
  ngAfterViewInit() {
    this.getBetHistory();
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

  getBetHistory() {
    this.filter.start_date = moment().format('YYYY-MM-DD');
        this.filter.end_date = moment().format('YYYY-MM-DD');
    //this.spinner.show();
    this.showloader=true;
    this.filterData = {"start_date":this.filter.start_date,"end_date":this.filter.end_date,"isFirst":1,"cancel":0,"mtype":this.marketType,"tnp":"4k8ZYv1695204235480"};
    this.service.getBetHistory(this.filterData, 'fancy/bet-history').subscribe((res) => this.intBetHistory(res));
  }
  openModel(){
    this.errorMsg='';
     this.form.reset();
         
    this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
  }
  intBetHistory(res:any) {
    //this.isFirst = 0;
    //$('#resultTable').dataTable().fnDestroy();
    this.bList = [];
    if (res.status === 1 && res.data !== null) {
      
      for (const item of res.data.items) {
        const cData = new AccountStatementBetObj(item);
        cData.betId = item._id.$oid;
        cData.date = item.created_on;
        this.bList.push(cData);
      }
      this.initDataTables('resultTable');
      console.log('Inside intBetHistory this.bList:' + JSON.stringify(this.bList));
    }else if(res.data === null){
      console.log('Inside else of data null');
     // this.bList = null;
     this.showloader=false;
    }
    else{
      // this.bList = null;
      this.showloader=false;
     }
    this.cdr.detectChanges();
    //this.spinner.hide();
    this.showloader=false;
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
    this.filterData = {"start_date":value1,"end_date":value2,"isFirst":1,"cancel":0,"mtype":this.marketType,"tnp":"4k8ZYv1695204235480"};
    console.log('Inside dfilter this.filterData' + JSON.stringify(this.filterData));
    this.showloader=true;
      this.service.getBetHistory(this.filterData, 'fancy/bet-history').subscribe((res) => this.intBetHistory(res));
     
      }
  
  setInputDate(sDate: Date, eDate: Date) {
    this.filterData = {"start_date":sDate,"end_date":eDate,"isFirst":1,"cancel":0,"mtype":this.marketType,"tnp":"4k8ZYv1695204235480"};
    console.log('Inside setInputDate of current bets component' + JSON.stringify(this.filterData));
    this.showloader=true;
      this.service.getBetHistory(this.filterData, 'fancy/bet-history').subscribe((res) => this.intBetHistory(res));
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
  const input1 = document.getElementById('startDate') as HTMLInputElement | null;
    const input2 = document.getElementById('endDate') as HTMLInputElement | null;
    const value1 = input1?.value;
    const value2 = input2?.value;
    let data;
      data={"start_date":value1,"end_date":value2,"isFirst":1,"cancel":0,"mtype":this.marketType,"tnp":"4k8ZYv1695204235480"};
      this.showloader=true;
      this.service.getBetHistory(data, 'fancy/bet-history').subscribe((res) => this.intBetHistory(res));
  
  }
  
  change(){
    this.errorMsg=''
    const input1 = document.getElementById('newPassword') as HTMLInputElement | null;
      const input2 = document.getElementById('newPasswordConfirm') as HTMLInputElement | null;
      const input3 = document.getElementById('changePassword') as HTMLInputElement | null;
      const value1 = input1?.value;
      const value2 = input2?.value;
      const value3 = input3?.value;
      this.showloader=true;
      const data={"oldpassword":value3,"password":value1,"cpassword":value2,"tnp":"FFOPxa1695624695056"}
    if (value1 != '' &&  value2 != '' && value3!='' && (value1==value2)) {
      this.authservice.changePassword(data).subscribe((res) => {
        if (res.status === 1) {
          this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
          this.showloader=false;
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

  initDataTables(domElId: string) {

    $(document).ready(function () {
      $('#' + domElId).DataTable({
        // 'scrollX': true,
        //'destroy': true,
        //'retrieve': true,
        //'stateSave': true,
        pageLength: 25,
        "columnDefs": [
          { "orderable": false, "targets": "_all" }
        ],
        'aoColumns': [
          { sWidth: "20%", bSearchable: false, bSortable: false },
          { sWidth: "20%", bSearchable: false, bSortable: false },
          { sWidth: "20%", bSearchable: false, bSortable: false },
          { sWidth: "20%", bSearchable: false, bSortable: false },
          { sWidth: "20%", bSearchable: false, bSortable: false },
          { sWidth: "20%", bSearchable: false, bSortable: false },
          { sWidth: "20%", bSearchable: false, bSortable: false },
          { sWidth: "20%", bSearchable: false, bSortable: false },
          { sWidth: "20%", bSearchable: false, bSortable: false },
        ],
        "order": [],
        'language': {
          'paginate': {
            'previous': '<ul id="pageNumberContent" class="pages">  <li id="prev"><a href="javascript:void(0);" class="prev1" style="pointer-events: none;">Prev</a></li></ul> ',
            'next': '<ul id="pageNumberContent" class="pages"><li id="next"><a href="javascript:void(0);" class="prev1" style="pointer-events: none;">Next</a></li></ul>'
          }
        },
        'drawCallback': function drawCallback() {
          $('.dataTables_paginate > .pagination').addClass('pagination-rounded');
        }
      }); // Complex headers with column visibility Datatable
    });
  }

}
