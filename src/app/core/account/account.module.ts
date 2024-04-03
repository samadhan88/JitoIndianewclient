import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccountRoutingModule } from './account-routing.module';
import { MyAccountComponent } from './my-account/my-account.component';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { BalanceOverviewComponent } from './balance-overview/balance-overview.component';
import { AccountStatementComponent } from './account-statement/account-statement.component';
import { MyBetsComponent } from './my-bets/my-bets.component';
import { BetsHistoryComponent } from './bets-history/bets-history.component';
import { ProfitLossComponent } from './profit-loss/profit-loss.component';
import { ActivityLogComponent } from './activity-log/activity-log.component';
import { CasinoBetHistoryComponent } from './casino-bet-history/casino-bet-history.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { TransactionHisComponent } from './transaction-his/transaction-his.component';
import { RequestStatusComponent } from './request-status/request-status.component';


@NgModule({
  declarations: [
    MyAccountComponent,
    MyProfileComponent,
    BalanceOverviewComponent,
    AccountStatementComponent,
    MyBetsComponent,
    BetsHistoryComponent,
    ProfitLossComponent,
    ActivityLogComponent,
    CasinoBetHistoryComponent,
    TransactionHisComponent,
    RequestStatusComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AccountRoutingModule
  ]
})
export class AccountModule { }
