export interface AccountStatementList {
    id: number;
    sid: number;
    description: string;
    type: string;
    amount: string;
    balance: string;
    marketId: string;
    status: number;
    remark: string;
    createdOn: string;
    fromto: string;
  }
  
  export class AccountStatementObj implements AccountStatementList {
    id: number;
    sid: number;
    description: string;
    type: string;
    amount: string;
    balance: string;
    marketId: string;
    status: number;
    remark: string;
    createdOn: string;
    fromto: string;
  
    constructor(item?: AccountStatementList) {
      this.id = item?.id || 0;
      this.sid = item?.sid || 0;
      this.description = item?.description || '';
      this.type = item?.type || '';
      this.amount = item?.amount || '';
      this.balance = item?.balance || '';
      this.marketId = item?.marketId || '';
      this.status = item?.status || 0;
      this.createdOn = item?.createdOn || '';
      this.remark= item?.remark || '';
      this.fromto= item?.fromto || '';
    }
  }
  
  
  /**********************************************
   * ACCOUNT-BET ********************************
   **********************************************/
  
  export interface AccountStatementBetList {
    betId: number;
    description: string;
    bType: string;
    price: string;
    size: number;
    date: string;
    sport: string;
    eventname: string;
    result: string;
    win: number;
    loss: number;
    profitLoss: number;
    rate: string;
    mType: string;
    runner: string;
    client: string;
  }
  
  export class AccountStatementBetObj implements AccountStatementBetList {
    betId: number;
    bType: string;
    description: string;
    price: string;
    sport: string;
    eventname: string;
    size: number;
    date: string;
    result: string;
    win: number;
    loss: number;
    profitLoss:number;
    rate: string;
    mType: string;
    runner: string;
    client: string;
  
    constructor(item?: AccountStatementBetList) {
      this.betId = item?.betId || 0;
      this.bType = item?.bType || '';
      this.description = item?.description || '';
      this.price = item?.price || '';
      this.size = item?.size|| 0;
      this.date = item?.date || '';
      this.result = item?.result || '';
      this.runner = item?.runner || '';
      this.client = item?.client || '';
      this.win = item?.win || 0;
      this.loss = item?.loss || 0;
      this.sport= item?.sport || '';
      this.eventname= item?.eventname || '';
      
      this.rate = item?.rate || '';
      this.mType = item?.mType || '';
      if(this.result=='WIN'){
        this.profitLoss=this.win;
      }
      else{
        this.profitLoss=this.loss;
      }
    }
  }
  
  /***PROFIT-LOSS*******************************************************************************************/
  
  /**********************************************
   * SPORT-LIST-PL ********************************
   **********************************************/
  
  export interface ProfitLossSportList {
    sportId: number;
    sportName: string;
    profitLoss: number;
  }
  
  export class ProfitLossSportObj implements ProfitLossSportList {
    sportId: number;
    sportName: string;
    profitLoss: number;
  
    constructor(item?: ProfitLossSportList) {
      this.sportId = item?.sportId || 0;
      this.sportName = item?.sportName || '';
      this.profitLoss = item?.profitLoss || 0;
    }
  }
  
  
  /**********************************************
   * EVENT-LIST-PL ********************************
   **********************************************/
  
  export interface ProfitLossEventList {
    eventId: number;
    eventName: string;
    sportName: string;
    slug: string;
    mType: string;
    profitLoss: number;
    settledDate: string;
  }
  
  export class ProfitLossEventObj implements ProfitLossEventList {
    eventId: number;
    eventName: string;
    sportName: string;
    slug: string;
    mType: string;
    profitLoss: number;
    settledDate: string;
  
    constructor(item?: ProfitLossEventList) {
      this.eventId = item?.eventId || 0;
      this.eventName = item?.eventName || '';
      this.sportName = item?.sportName || '';
      this.slug = item?.slug || '';
      this.mType = item?.mType || '';
      this.settledDate = item?.settledDate || '';
      this.profitLoss = item?.profitLoss || 0;
    }
  }
  
  /**********************************************
   * MARKET-LIST-PL ********************************
   **********************************************/
  
  export interface ProfitLossMarketList {
    eventId: number;
    marketId: string;
    mType: string;
    winner: string;
    description: string;
    profitLoss: number;
    settledDate: string;
  }
  
  export class ProfitLossMarketObj implements ProfitLossMarketList {
    eventId: number;
    marketId: string;
    mType: string;
    winner: string;
    description: string;
    profitLoss: number;
    settledDate: string;
  
    constructor(item?: ProfitLossMarketList) {
      this.eventId = item?.eventId || 0;
      this.marketId = item?.marketId || '';
      this.mType = item?.mType || '';
      this.winner = item?.winner || '';
      this.description = item?.description || '';
      this.settledDate = item?.settledDate || '';
      this.profitLoss = item?.profitLoss || 0;
    }
  }
  
  /**********************************************
   * MARKET-PL-BET ********************************
   **********************************************/
  
  export interface ProfitLossBetList {
    betId: number;
    description: string;
    bType: string;
    price: string;
    rate: number;
    size: number;
    date: string;
    result: string;
    win: number;
    loss: number;
    createdOn: string;
    mType: string;
  }
  
  export class ProfitLossBetObj implements ProfitLossBetList {
    betId: number;
    bType: string;
    description: string;
    price: string;
    rate: number;
    size: number;
    date: string;
    result: string;
    win: number;
    loss: number;
    createdOn: string;
    mType: string;
  
    constructor(item?: ProfitLossBetList) {
      this.betId = item?.betId || 0;
      this.bType = item?.bType || '';
      this.description = item?.description || '';
      this.price = item?.price || '';
      this.rate = item?.rate || 0;
      this.size = item?.size || 0;
      this.date = item?.date || '';
      this.result = item?.result || '';
      this.win = item?.win || 0;
      this.loss = item?.loss || 0;
      this.createdOn = item?.createdOn || '';
      this.mType = item?.mType || '';
    }
  }
  
  /**********************************************
   * CASINO-BET ********************************
   **********************************************/
  
  export interface CasinoBetList {
    betId: number;
    description: string;
    type: string;
    bType: string;
    amount: number;
    date: string;
    result: string;
    win: number;
    loss: number;
  }
  
  export class CasinoBetObj implements CasinoBetList {
    betId: number;
    description: string;
    type: string;
    bType: string;
    amount: number;
    date: string;
    result: string;
    win: number;
    loss: number;
  
    constructor(item?: CasinoBetList) {
      this.betId = item?.betId || 0;
      this.bType = item?.bType || '';
      this.description = item?.description || '';
      this.type = item?.type || '';
      this.amount = item?.amount || 0;
      this.date = item?.date || '';
      this.result = item?.result || '';
      this.win = item?.win || 0;
      this.loss = item?.loss || 0;
    }
  }
  
  
  