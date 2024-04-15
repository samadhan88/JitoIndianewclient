import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { AngularFireModule } from "@angular/fire/compat";
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { environment } from 'src/environments/environment';
import 'firebase/compat/auth';
import 'firebase/compat/messaging';
import 'firebase/compat/firestore';
import firebase from 'firebase/compat/app';
import {initializeApp} from 'firebase/app';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import { LoginComponent } from './public/login/login.component';
import { IdleService } from './shared/services/idle.service';
import { SignupComponent } from './public/signup/signup.component';
import { RouterModule } from '@angular/router';
import { ForgotPassComponent } from './public/forgot-pass/forgot-pass.component';
import { ClipboardModule } from 'ngx-clipboard';
import { ClickOutsideModule } from 'ng-click-outside';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignupComponent,
    ForgotPassComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    FormsModule,
    ClickOutsideModule,
    ReactiveFormsModule,
    RouterModule,
    ClipboardModule,
    AngularFireModule.initializeApp({apiKey: "AIzaSyDa1WTn4bgzm3pmdwvUAIiSruwjChaPH7o",
    authDomain: "jeetoindia-f0778.firebaseapp.com",
    projectId: "jeetoindia-f0778",
    storageBucket: "jeetoindia-f0778.appspot.com",
    messagingSenderId: "96591011",
    appId: "1:96591011:web:4242f268cf49e4e017f316",
    measurementId: "G-4TE3WGJ6B8"},'reservas'),
    AngularFireAuthModule,
    
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [IdleService],
  bootstrap: [AppComponent]
})
export class AppModule { }
