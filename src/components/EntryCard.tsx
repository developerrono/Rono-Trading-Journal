import { Edit2, Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JournalEntry } from "@/types/journal";
import { Badge } from "@/components/ui/badge";

interface EntryCardProps {
  entry: JournalEntry;
  onEdit: (entry: JournalEntry) => void;
  onDelete: (id: string) => void;
}

export const EntryCard = ({ entry, onEdit, onDelete }: EntryCardProps) => {
  const isWin = entry.result > 0;
  const resultColor = isWin ? "text-success" : "text-destructive";

  return (
    <div className="glass-card p-6 hover-lift">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-bold text-foreground">{entry.currencyPair}</h3>
            <Badge variant={entry.tradeType === "Buy" ? "default" : "secondary"}>
              {entry.tradeType}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {new Date(entry.date).toLocaleDateString()} • {entry.timeSession}
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(entry)}
            className="hover:bg-primary/10"
          >
            <Edit2 className="w-4 h-4 text-primary" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(entry.id)}
            className="hover:bg-destructive/10"
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Entry:</span>
          <span className="font-medium">{entry.entryPrice.toFixed(5)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Exit:</span>
          <span className="font-medium">{entry.exitPrice.toFixed(5)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Reason:</span>
          <span className="font-medium text-right flex-1 ml-4">{entry.reason}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-sm text-muted-foreground">Result</span>
        <div className={`flex items-center gap-1 font-bold ${resultColor}`}>
          {isWin ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>{Math.abs(entry.result).toFixed(2)} pips</span>
        </div>
      </div>

      {entry.comments && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground italic">{entry.comments}</p>
        </div>
      )}
    </div>
  );
};
