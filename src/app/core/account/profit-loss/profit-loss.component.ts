import { ChangeDetectorRef, Component } from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { Router } from '@angular/router';
import * as moment from 'moment'; // Momentjs
import { FormGroup, Validators, FormBuilder, AbstractControl, ValidationErrors } from '@angular/forms';
declare var $: any;

interface listData {
  id: string;
  starttime: string;
  settleDate: string;
  description: string;
  pl: number;
  comm: string;
  eventName: string;
  sport: string;
  npl: number;
  trans: any[];
  checked?: boolean;
}

// tslint:disable-next-line:class-name
class listDataObj implements listData {
  id: string;
  starttime: string;
  settleDate: string;
  description: string;
  pl: number;
  comm: string;
  eventName: string;
  sport: string;
  npl: number;
  trans: any[];
  checked?: boolean;
}

interface transData {
  id: string;
  sec: string;
  price: string;
  stake: string;
  bType: string;
  placed: string;
  pl: string;
}

// tslint:disable-next-line:class-name
class transObj implements transData {
  id: string;
  sec: string;
  price: string;
  stake: string;
  bType: string;
  placed: string;
  pl: string;
}

@Component({
  selector: 'app-profit-loss',
  templateUrl: './profit-loss.component.html',
  styleUrls: ['./profit-loss.component.scss']
})
export class ProfitLossComponent {
  form: FormGroup;
  public profileData: any;
  public filter: any = {};
  aList: listData[] = [];
  aListCopy: listData[] = [];
  dateTime: any;
  aListTotal: any;
  sid = '4';
  fType: string;
  public uid: string;
  marketType: string = 'match_odd';
  openbetsmodel = 'none';
  name1 = '';
  name2 = '';
  name3 = '';
  public errorMsg: string = '';
  matchodd: boolean = true;
  bookmake: boolean = false;
  fancy: boolean = false;
  showloader: boolean = false;
  fancy2: boolean = false;
  casino: boolean = false;
  totalNumberPages = 0;
  page = 1;
  pageSize = 25;
  constructor(

    private cdr: ChangeDetectorRef,
    private service: AccountService,
    private authservice: AuthService,
    private formBuilder: FormBuilder,
    private router: Router,
    private env: EnvService) {
    this.createForm();
    //this.uid=this.activatedRoute.snapshot.params['id'];
  }

  ngOnInit() {
    this.dateTime = new Date();
    this.dateTime = moment(this.dateTime, 'MM-DD-YYYY HH:mm:ss', true).format("YYYY-MM-DD HH:mm:ss");
    setInterval(() => {
      this.dateTime = new Date();
      this.dateTime = moment(this.dateTime, 'MM-DD-YYYY HH:mm:ss', true).format("YYYY-MM-DD HH:mm:ss");
    }, 1000)
    this.getProfileData();

  }
  ngAfterViewInit() {
    this.getProfitloss();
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

  getProfitloss() {
    this.filter.start_date = moment().format('YYYY-MM-DD');
    this.filter.end_date = moment().format('YYYY-MM-DD');
    this.showloader = true;
    const data = { "start": this.filter.start_date, "end": this.filter.end_date, "sid": "4", "ftype": "today", "mtype": this.marketType, "uid": this.uid };
    var encrypted = this.authservice.stringEncryption(data);
    const data1 = { data2: encrypted }
    this.service.getbetProfitLoss(data1).subscribe((res) => {
      if (res.status === 1) {
        this.onSuccess(res)
      }
      this.cdr.detectChanges();
    });
  }
  onSuccess(res: any) {
    if (res.status !== undefined && res.status === 1) {
      //$('#resultTable').dataTable().fnDestroy();
      this.showloader = false;
      /*if(res.error){
        this.toster.error(res.error.message);
      }*/

      if (res.cUserData !== undefined && res.cUserData.length > 0) {
        const data = this.authservice.stringDecryption(res.cUserData);
        /*this.cUserName = data.cUserName;
        this.pUserId =  data.pid;
        this.isBack =  data.isBack;
        this.isCanSettle = data.isCanSettle;*/
      }
      if (res.data !== undefined && res.data !== undefined) {
        const data: listData[] = [];
        this.aList = [];
        if (res?.data?.length > 0) {
          const items = this.authservice.stringDecryption(res.data);

          for (const item of items) {
            const cData: listData = new listDataObj();
            cData.id = item?.id;
            cData.starttime = item?.start_time;
            cData.settleDate = item?.setteled_date;
            cData.description = item?.description;
            cData.eventName = item?.eventname;
            cData.sport = item?.sport;
            cData.pl = item?.pl;
            cData.comm = item?.comm;
            cData.npl = item?.net_pl;
            cData.trans = item?.transaction;

            data.push(cData);
          }
          // this.initDataTables('resultTable');
        } else {
          //this.isEmpty = true;
        }
        this.aListCopy = JSON.parse(JSON.stringify(data));
        this.aList = data.slice(0, this.pageSize);
        this.aListTotal = res?.total;
        this.totalNumberPages = Math.ceil(data.length / this.pageSize);
        //console.log('Inside onSuccess of client profit loss component value of items is:' + JSON.stringify(this.aListTotal));
        console.log('Inside onSuccess of client profit loss component value of items is:' + JSON.stringify(this.aList));
      }
    }
  }
  changePage(page:number) {
    this.page = page;
    this.aList = this.aListCopy.slice((this.page -1) * this.pageSize, this.page * this.pageSize)
  }
  nextPage() {
    this.page = this.page + 1;
    this.aList = this.aListCopy.slice((this.page -1) * this.pageSize, this.page * this.pageSize)
  }
  prevPage() {
    this.page = this.page - 1;
    this.aList = this.aListCopy.slice((this.page -1) * this.pageSize, this.page * this.pageSize)
  }
  openModel() {
    this.errorMsg = '';
    this.form.reset();

    this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
  }
  filters(search: string) {
    this.fType = search;
    this.filter.isFirst = 0;
    console.log('filters');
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
    // this.filterChanged.emit(this.filter);
    //this.dfilter();

  }
  dfilter() {
    const input1 = document.getElementById('startDate') as HTMLInputElement | null;
    const input2 = document.getElementById('endDate') as HTMLInputElement | null;
    const value1 = input1?.value;
    const value2 = input2?.value;
    console.log(value1);
    console.log(value2); // 👉️ "Initial value"
    if (value1 != " " && value2 != " ") {
      //const data ={"start":value1,"end":value2};
      this.showloader = true;
      const data = { "start": value1, "end": value2, "sid": this.sid, "mtype": this.marketType, "uid": this.uid };
      console.log('data:' + JSON.stringify(data));
      var encrypted = this.authservice.stringEncryption(data);
      const data1 = { data2: encrypted }
      this.service.getbetProfitLoss(data1).subscribe((res) => this.onSuccess(res));
    }


  }
  setInputDate(sDate: Date, eDate: Date) {
    const data = { "start": sDate, "end": eDate, "sid": this.sid,"mtype": this.marketType, "uid": this.uid };
    console.log('Inside setInputDate data:' + JSON.stringify(data));
    this.showloader = true;
    var encrypted = this.authservice.stringEncryption(data);
    const data1 = { data2: encrypted }
    this.service.getbetProfitLoss(data1).subscribe((res) => this.onSuccess(res));

  }
  loadMore(id: any, item: any) {
    item.checked = !item.checked;
  }
  getProfileData() {
    this.service.getUserProfile().subscribe((res) => {
      if (res.status === 1) {
        const data = this.authservice.stringDecryption(res.data);
        this.profileData = data;
        console.log('Inside getProfileData:' + JSON.stringify(this.profileData));
      }
      this.cdr.detectChanges();
    });
  }
  filterSport(e: any) {
    this.sid = e.target.value;
    const input1 = document.getElementById('startDate') as HTMLInputElement | null;
    const input2 = document.getElementById('endDate') as HTMLInputElement | null;
    const value1 = input1?.value;
    const value2 = input2?.value;
    const data = { "start": value1, "end": value2, "sid": this.sid, "ftype": "week", "mtype": this.marketType, "uid": this.uid };
    console.log('data' + JSON.stringify(data));
    var encrypted = this.authservice.stringEncryption(data);
    const data1 = { data2: encrypted }
    this.service.getbetProfitLoss(data1).subscribe((res) => this.onSuccess(res));

  }
  setNewBets(mType: any) {
    this.marketType = mType;
    if (mType == 'match_odd') {
      this.sid = '4'
      this.matchodd = true;
      this.bookmake = false;
      this.fancy = false;
      this.fancy2 = false;
      this.casino = false;

    }
    else if (mType == 'fancy') {
      this.sid = '4'
      this.matchodd = false;
      this.bookmake = false;
      this.fancy = true;
      this.fancy2 = false;
      this.casino = false;

    }
    else if (mType == 'fancy2') {
      this.sid = '4'
      this.matchodd = false;
      this.bookmake = false;
      this.fancy = false;
      this.fancy2 = true;
      this.casino = false;
    }
    else if (mType == 'casino') {
      this.matchodd = false;
      this.bookmake = false;
      this.fancy = false;
      this.fancy2 = false;
      this.casino = true;
      this.sid = '9999'
    }
    else if (mType == 'bookmaker') {
      this.sid = '4'
      this.matchodd = false;
      this.bookmake = true;
      this.fancy = false;
      this.fancy2 = false;
      this.casino = false;

    }
    else {

    }
    const input1 = document.getElementById('startDate') as HTMLInputElement | null;
    const input2 = document.getElementById('endDate') as HTMLInputElement | null;
    const value1 = input1?.value;
    const value2 = input2?.value;
    //let data;
    const data = { "start": value1, "end": value2, "sid": this.sid, "ftype": 'week', "mtype": this.marketType, "uid": this.uid };
    console.log('data:' + JSON.stringify(data));
    this.showloader = true;
    var encrypted = this.authservice.stringEncryption(data);
    const data1 = { data2: encrypted }
    this.service.getbetProfitLoss(data1).subscribe((res) => this.onSuccess(res));

  }
  change() {
    this.errorMsg = ''
    const input1 = document.getElementById('newPassword') as HTMLInputElement | null;
    const input2 = document.getElementById('newPasswordConfirm') as HTMLInputElement | null;
    const input3 = document.getElementById('changePassword') as HTMLInputElement | null;
    const value1 = input1?.value;
    const value2 = input2?.value;
    const value3 = input3?.value;
    const data = { "oldpassword": value3, "password": value1, "cpassword": value2, "tnp": "FFOPxa1695624695056" }
    if (value1 != '' && value2 != '' && value3 != '' && (value1 == value2)) {
      this.authservice.changePassword(data).subscribe((res) => {
        if (res.status === 1) {
          this.openbetsmodel = this.openbetsmodel === 'none' ? 'block' : 'none';
        }
        else {
          this.errorMsg = res?.message;
        }

      });
    }
    else {
      this.errorMsg = 'please enter valid data';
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
          { sWidth: "15%", bSearchable: false, bSortable: false },
          { sWidth: "15%", bSearchable: false, bSortable: false },
          { sWidth: "15%", bSearchable: false, bSortable: false },
          { sWidth: "15%", bSearchable: false, bSortable: false },
          //{ sWidth: "15%", bSearchable: false, bSortable: false },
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
