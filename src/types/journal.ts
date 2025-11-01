export interface JournalEntry {
  id: string;
  date: string;
  timeSession: string;
  currencyPair: string;
  tradeType: 'Buy' | 'Sell';
  reason: string;
  entryPrice: number;
  exitPrice: number;
  comments: string;
  result: number; // Pips gained/lost
}

export interface JournalStats {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
  averagePips: number;
  totalPips: number;
}
