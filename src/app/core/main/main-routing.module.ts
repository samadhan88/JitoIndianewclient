import {NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { InplayComponent } from './inplay/inplay.component';
import { SportsComponent } from './sports/sports.component';
import { DetailComponent } from './detail/detail.component';
import { CanAuthActivate, CanDetailActivate } from 'src/app/shared/guard/auth.guard';
import { CasinoDetailComponent } from './casino-detail/casino-detail.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { DepositComponent } from './deposit/deposit.component';
import { WithdrawComponent } from './withdraw/withdraw.component';
import { ClipboardModule } from 'ngx-clipboard';
import { SportdetailComponent } from './sportdetail/sportdetail.component';
import { EditStackComponent } from './edit-stack/edit-stack.component';
import { MultiMarketComponent } from './multi-market/multi-market.component';


const routes: Routes = [
  {
    path: '',
    component: LandingPageComponent
  },
  {
    path: 'casino',
    component: LandingPageComponent
  },
  {
    path: 'inplay',
    component: InplayComponent
  },
  {
    path: 'edit-stack',
    component: EditStackComponent
  },
  {
    path: 'sports',
    component: SportsComponent
  },
  {
    path: 'deposit',
    component: DepositComponent
  },
  {
    path: 'withdraw',
    component: WithdrawComponent
  },
  {
    path: 'multi-market',
    component: MultiMarketComponent
  },
  {
    path: 'sports/:slug',
    component: SportsComponent
  },
  {
    path: 'sportsdetail/:slug',
    component: SportdetailComponent,
    pathMatch: 'full'
  },
  {
    path: 'casinodetail/:id/:code',
    component: CasinoDetailComponent,
    canActivate: [CanDetailActivate]
  },
  {
    path: 'detail/:id/:sportId',
    component: DetailComponent
  },
  {
    path: 'detail/:id/:sportId/:matchId',
    component: DetailComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes),FormsModule,ClipboardModule,
    ReactiveFormsModule],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
  exports: [RouterModule],
  
})
export class MainRoutingModule { }
