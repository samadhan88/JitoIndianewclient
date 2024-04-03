import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyAccountComponent } from './my-account/my-account.component';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { BalanceOverviewComponent } from './balance-overview/balance-overview.component';
import { AccountStatementComponent } from './account-statement/account-statement.component';
import { MyBetsComponent } from './my-bets/my-bets.component';
import { BetsHistoryComponent } from './bets-history/bets-history.component';
import { ProfitLossComponent } from './profit-loss/profit-loss.component';
import { ActivityLogComponent } from './activity-log/activity-log.component';
import { CasinoBetHistoryComponent } from './casino-bet-history/casino-bet-history.component';
import { TransactionHisComponent } from './transaction-his/transaction-his.component';
import { RequestStatusComponent } from './request-status/request-status.component';

const routes: Routes = [
  {
    path: '',
    component: MyAccountComponent
  },
  {
    path: 'myprofile',
    component: MyProfileComponent
  },
  {
    path: 'balance',
    component: BalanceOverviewComponent
  },
  {
    path: 'AccountStatement',
    component: AccountStatementComponent
  },
  {
    path: 'request',
    component: RequestStatusComponent
  },
  {
    path: 'mybets',
    component: MyBetsComponent
  },
  {
    path: 'bethistory',
    component: BetsHistoryComponent
  },
  {
    path: 'ProfitLoss',
    component: ProfitLossComponent
  },
  {
    path: 'casinobetHistory',
    component: CasinoBetHistoryComponent
  },
  {
    path: 'activitylog',
    component: ActivityLogComponent
  },
  {
    path: 'transactionHis',
    component: TransactionHisComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AccountRoutingModule { }
