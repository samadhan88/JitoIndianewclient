import {NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { CommonModule } from '@angular/common';


import { MainRoutingModule } from './main-routing.module';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { InplayComponent } from './inplay/inplay.component';
import { SportsComponent } from './sports/sports.component';
// Import your library
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { DetailComponent } from './detail/detail.component';
import { SafePipe } from 'src/app/shared/services/safe.pipe';
import { CasinoDetailComponent } from './casino-detail/casino-detail.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { DepositComponent } from './deposit/deposit.component';
import { WithdrawComponent } from './withdraw/withdraw.component';
import { ClipboardModule } from 'ngx-clipboard';
import { SportdetailComponent } from './sportdetail/sportdetail.component';
import { EditStackComponent } from './edit-stack/edit-stack.component';
import { MultiMarketComponent } from './multi-market/multi-market.component';

@NgModule({
  declarations: [
    LandingPageComponent,
    InplayComponent,
    SportsComponent,
    DetailComponent,
    SafePipe,
    CasinoDetailComponent,
    DepositComponent,
    WithdrawComponent,
    SportdetailComponent,
    EditStackComponent,
    MultiMarketComponent,
  ],
  imports: [
    CommonModule,
    MainRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SlickCarouselModule,
    ClipboardModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MainModule { }
