import { ChangeDetectorRef, Component, ViewChild, ElementRef } from '@angular/core';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { AccountStatementList, AccountStatementObj, AccountStatementBetList, AccountStatementBetObj } from 'src/app/shared/models/account';
import { ActivatedRoute, Route, Router, Routes } from '@angular/router';

@Component({
  selector: 'app-casino-detail',
  templateUrl: './casino-detail.component.html',
  styleUrls: ['./casino-detail.component.scss']
})
export class CasinoDetailComponent {
  @ViewChild('iframeLoad', { static: false }) iframeLoad: ElementRef;
  public yt: any;
  public eid: string;
  public code: string;
  showLoader = false;
  constructor(private cdr: ChangeDetectorRef,
    private service: AccountService,
    private authservice: AuthService,
    public activatedRoute: ActivatedRoute,
    private router: Router,
    private env: EnvService) {
    this.eid = this.activatedRoute.snapshot.params['id'];
    this.code = this.activatedRoute.snapshot.params['code'];
  }

  ngOnInit() {
    this.showLoader = true;
    this.getCasinoUrl(null);
  }
  getCasinoUrl(item: any) {
    this.cdr.detectChanges();
    let data = { "platform": this.code, "gameId": this.eid };
    //console.log('Inside getCasinoUrl of casino component data:' + JSON.stringify(data));
    this.service.getCasionUrl(data).subscribe((res) => {
      if (res.code === 444) {
        this.authservice.logout().subscribe(res=>{
          this.showLoader = false
          this.router.navigate(['/login'])
        });
      } else if (res.gameUrl !== null) {
        this.openCasino(res?.gameUrl);
      } else {
        this.iframeLoad.nativeElement.innerHTML = '<div class="text-center text-danger p-4">Something wrong to get url.. Plz try again.!</div>';
        this.cdr.detectChanges();
        this.showLoader = false;
      }
    });
  }
  openCasino(iurl: any) { // INIT IFRAME
    //this.loaderShow = false;
    console.log('iurl' + iurl);
    this.yt = '<iframe class="casino-iframe" src="' + iurl + '" frameborder="0" id="casino-fram" allow="autoplay; encrypted-media"  allowfullscreen></iframe>';
    this.iframeLoad.nativeElement.innerHTML = this.yt;
    this.showLoader = false;
  }

}
