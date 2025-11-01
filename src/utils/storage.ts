import { JournalEntry } from "@/types/journal";

const STORAGE_KEY = "rono-trading-journal";

export const loadEntries = (): JournalEntry[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading entries:", error);
    return [];
  }
};

export const saveEntries = (entries: JournalEntry[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error("Error saving entries:", error);
  }
};

export const exportToCSV = (entries: JournalEntry[]): void => {
  const headers = [
    "Date",
    "Time Session",
    "Currency Pair",
    "Trade Type",
    "Entry Price",
    "Exit Price",
    "Reason",
    "Comments",
    "Result (Pips)",
  ];

  const rows = entries.map((entry) => [
    entry.date,
    entry.timeSession,
    entry.currencyPair,
    entry.tradeType,
    entry.entryPrice.toString(),
    entry.exitPrice.toString(),
    `"${entry.reason}"`,
    `"${entry.comments}"`,
    entry.result.toFixed(2),
  ]);

  const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `rono-trading-journal-${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
};
