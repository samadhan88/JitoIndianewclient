import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { RouterModule } from '@angular/router';
import { AuthService } from './services/auth.service';
import { EnvService } from './services/env.service';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { CanAuthActivate, CanDetailActivate, CanLoginActivate } from './guard/auth.guard';
import { APIService } from './services/api.service';
import { BaseComponent } from './components/common.component';
import { SafePipe } from './services/safe.pipe';
import { SharedataService } from './services/sharedata.service';
import { BasicAuthInterceptor } from './interceptor/auth.interceptor';
import { BetplaceService } from './services/betplace.service';
import { AlertService } from './services/alert.service';
import { AccountHeaderComponent } from './components/account-header/account-header.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { ErrorInterceptor } from './interceptor/error.interceptor';
import { BroadcastService } from './services/broadcast.service';
import { ClickOutsideModule } from 'ng-click-outside';

@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    BaseComponent,
    AccountHeaderComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    HttpClientModule,
    ClickOutsideModule,
    FormsModule,
    ReactiveFormsModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  exports: [
    HeaderComponent,
    FooterComponent,
    BaseComponent,
    AccountHeaderComponent
  ],
  providers: [AuthService,
    EnvService,
    APIService,
    CanAuthActivate, CanLoginActivate, CanDetailActivate,
    SharedataService,
    BetplaceService,
    AlertService,
    BroadcastService,
    { provide: HTTP_INTERCEPTORS, useClass: BasicAuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }]
})
export class SharedModule { }
