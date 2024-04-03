import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './public/login/login.component';
import { SignupComponent } from './public/signup/signup.component';
import { CanAuthActivate, CanLoginActivate } from './shared/guard/auth.guard';
import { ForgotPassComponent } from './public/forgot-pass/forgot-pass.component';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./core/main/main.module').then(m => m.MainModule),
    canActivate: []
  },
  {
    path: 'account',
    loadChildren: () =>
      import('./core/account/account.module').then(m => m.AccountModule),
    canActivate: [CanAuthActivate]
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [CanLoginActivate]
  },
  {
    path: 'signin',
    component: SignupComponent,
    canActivate: [CanLoginActivate]
  
  },
  {
    path: 'forgotPass',
    component: ForgotPassComponent,
    canActivate: [CanLoginActivate]
  
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppRoutingModule { }
