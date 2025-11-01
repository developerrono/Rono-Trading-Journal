import { JournalEntry, JournalStats } from "@/types/journal";

export const calculateStats = (entries: JournalEntry[]): JournalStats => {
  if (entries.length === 0) {
    return {
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      winRate: 0,
      averagePips: 0,
      totalPips: 0,
    };
  }

  const winningTrades = entries.filter((e) => e.result > 0).length;
  const losingTrades = entries.filter((e) => e.result < 0).length;
  const totalPips = entries.reduce((sum, e) => sum + e.result, 0);
  const averagePips = totalPips / entries.length;
  const winRate = (winningTrades / entries.length) * 100;

  return {
    totalTrades: entries.length,
    winningTrades,
    losingTrades,
    winRate,
    averagePips,
    totalPips,
  };
};
