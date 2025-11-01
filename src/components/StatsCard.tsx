import { TrendingUp, TrendingDown, Target, Activity } from "lucide-react";
import { JournalStats } from "@/types/journal";

interface StatsCardProps {
  stats: JournalStats;
}

export const StatsCard = ({ stats }: StatsCardProps) => {
  const statItems = [
    {
      label: "Total Trades",
      value: stats.totalTrades,
      icon: Activity,
      color: "text-accent",
    },
    {
      label: "Win Rate",
      value: `${stats.winRate.toFixed(1)}%`,
      icon: Target,
      color: "text-primary",
    },
    {
      label: "Average Pips",
      value: stats.averagePips.toFixed(2),
      icon: stats.averagePips >= 0 ? TrendingUp : TrendingDown,
      color: stats.averagePips >= 0 ? "text-success" : "text-destructive",
    },
    {
      label: "Total Pips",
      value: stats.totalPips.toFixed(2),
      icon: stats.totalPips >= 0 ? TrendingUp : TrendingDown,
      color: stats.totalPips >= 0 ? "text-success" : "text-destructive",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className="glass-card p-6 hover-lift"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground text-sm font-medium">
                {item.label}
              </span>
              <Icon className={`w-5 h-5 ${item.color}`} />
            </div>
            <p className={`text-3xl font-bold ${item.color}`}>{item.value}</p>
          </div>
        );
      })}
    </div>
  );
};
