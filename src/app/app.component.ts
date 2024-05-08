import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { EnvService } from 'src/app/shared/services/env.service';
import { AuthService } from './shared/services/auth.service';
import * as moment from 'moment';
import { IdleService } from './shared/services/idle.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Jaduwin';
  public logoUrl: string;
  isMobile = false;
  constructor(private env: EnvService, private idleService: IdleService, public router: Router, public authService: AuthService) {
    this.logoUrl = this.env.themeDefaultSetting(this.env.CURRANT_THEME).logo;
    this.setupSYS();

  }
  ngOnInit() {
    this.checkWidth(window.innerWidth);
    if (window.localStorage.getItem('lastActiveDate')) {
      const lastActiveDate = moment(window.localStorage.getItem('lastActiveDate'));
      const minutesDiff = moment().diff(lastActiveDate, 'seconds');
      /*if (minutesDiff >= 10) {
        window.localStorage.clear();
        window.sessionStorage.clear();
        this.router.navigate(['/'])
      }*/
    }
    this.idleService.onTimeout.subscribe(() => {
      if (window.localStorage.getItem('ROYALTOKEN_KEY') && !this.router.url.includes('casinodetail')) {
        //window.localStorage.clear();
        //window.sessionStorage.clear();
        //this.router.navigate(['/'])
      }
      if (!window.localStorage.getItem('ROYALTOKEN_KEY') && !this.router.url.includes('casinodetail')) {
        //this.router.navigate(['/'])
      }
    });
    // Check for activity in other tabs
    setInterval(() => {
      const lastActivity = this.idleService.getLastActivity();
      const currentTime = Date.now();
      const idleTime = currentTime - lastActivity;

      if (idleTime > this.idleService.timeout) {
        this.idleService.onTimeout.emit();
      }
    }, 10000); // Check every 10 seconds for activity in other tabs

    this.idleService.resetTimer();
  }
  setupSYS() {
    const sys = this.env.themeDefaultSetting(this.env.CURRANT_THEME);
    document.getElementsByTagName('title')[0].text = sys.systemname;
    document.getElementsByTagName('link')[0].href = sys.favIcon;
    // const xhm = setTimeout(() => {
    //   clearTimeout(xhm);
    //   const logoClass = this.elRef.nativeElement.querySelectorAll('.syslogo'); // LOGO
    //   for (let i = 0; i < logoClass.length; i++) { // UPDATE ALL LOGOS
    //     this.renderer.setAttribute(logoClass[i], 'src', sys.logo + '?v=' + times);
    //   }
    // }, 300);
  }

  checkAccountUrl() {
    return this.router.url.includes('/account') && this.router.url !== '/account';
  }


  @HostListener('window:unload', ['$event'])
  unloadHandler(event: any): void {
    // This code will execute when the browser is being closed without refreshing the page.
    if (window.localStorage.getItem('ROYALTOKEN_KEY')) {
      window.localStorage.setItem('lastActiveDate', new Date().toISOString());
    }
  }

  @HostListener('window:keydown') onClick() {
    this.idleService.userDidActivity();
  }

  @HostListener('window:mousemove') onMove() {
    if (window.localStorage.getItem('ROYALTOKEN_KEY')) {
      window.localStorage.setItem('lastActiveDate', new Date().toISOString());
    }
    this.idleService.userDidActivity();
  }

  checkWidth(width: number) {
    this.isMobile = width <= 600;
  }
  @HostListener('window:resize', ['$event'])
  onResize(event:any) {
    this.checkWidth(event.target.innerWidth);
  }
}
