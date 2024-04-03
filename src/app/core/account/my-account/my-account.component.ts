import { ChangeDetectorRef,Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/shared/services/auth.service';
import { AccountService } from 'src/app/shared/services/account.service';
import { EnvService } from 'src/app/shared/services/env.service';

@Component({
  selector: 'app-my-account',
  templateUrl: './my-account.component.html',
  styleUrls: ['./my-account.component.scss']
})
export class MyAccountComponent {
  public profileData: any;
  constructor(private authService: AuthService,private router:Router,private service: AccountService,private cdr: ChangeDetectorRef) {

  }
  ngOnInit() {
    this.getProfileData();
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
