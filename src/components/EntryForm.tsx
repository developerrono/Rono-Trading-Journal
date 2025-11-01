import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JournalEntry } from "@/types/journal";
import { Calendar, Clock, DollarSign, TrendingUp, FileText } from "lucide-react";
import { toast } from "sonner";

interface EntryFormProps {
  entry?: JournalEntry | null;
  onSubmit: (entry: Omit<JournalEntry, "id"> | JournalEntry) => void;
  onCancel: () => void;
}

export const EntryForm = ({ entry, onSubmit, onCancel }: EntryFormProps) => {
  const [formData, setFormData] = useState<Omit<JournalEntry, "id">>({
    date: entry?.date || new Date().toISOString().split("T")[0],
    timeSession: entry?.timeSession || "",
    currencyPair: entry?.currencyPair || "",
    tradeType: entry?.tradeType || "Buy",
    reason: entry?.reason || "",
    entryPrice: entry?.entryPrice || 0,
    exitPrice: entry?.exitPrice || 0,
    comments: entry?.comments || "",
    result: entry?.result || 0,
  });

  const currencyPairs = [
    "EUR/USD", "GBP/USD", "USD/JPY", "USD/CHF", "AUD/USD", 
    "USD/CAD", "NZD/USD", "EUR/GBP", "EUR/JPY", "GBP/JPY"
  ];

  const timeSessions = ["Asian", "London", "New York", "Sydney"];

  useEffect(() => {
    // Auto-calculate result based on entry/exit prices
    if (formData.entryPrice && formData.exitPrice) {
      const pips = formData.tradeType === "Buy" 
        ? (formData.exitPrice - formData.entryPrice) * 10000
        : (formData.entryPrice - formData.exitPrice) * 10000;
      setFormData(prev => ({ ...prev, result: pips }));
    }
  }, [formData.entryPrice, formData.exitPrice, formData.tradeType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.date || !formData.timeSession || !formData.currencyPair || 
        !formData.reason || formData.entryPrice === 0 || formData.exitPrice === 0) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (entry) {
      onSubmit({ ...formData, id: entry.id });
      toast.success("Trade updated successfully!");
    } else {
      onSubmit(formData);
      toast.success("Trade added successfully!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
      <h2 className="text-2xl font-bold text-gradient mb-6">
        {entry ? "Edit Trade" : "Add New Trade"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="date" className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            Date
          </Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="glass"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="timeSession" className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Time Session
          </Label>
          <Select
            value={formData.timeSession}
            onValueChange={(value) => setFormData({ ...formData, timeSession: value })}
          >
            <SelectTrigger className="glass">
              <SelectValue placeholder="Select session" />
            </SelectTrigger>
            <SelectContent>
              {timeSessions.map((session) => (
                <SelectItem key={session} value={session}>
                  {session}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="currencyPair" className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-primary" />
            Currency Pair
          </Label>
          <Select
            value={formData.currencyPair}
            onValueChange={(value) => setFormData({ ...formData, currencyPair: value })}
          >
            <SelectTrigger className="glass">
              <SelectValue placeholder="Select pair" />
            </SelectTrigger>
            <SelectContent>
              {currencyPairs.map((pair) => (
                <SelectItem key={pair} value={pair}>
                  {pair}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tradeType" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            Trade Type
          </Label>
          <Select
            value={formData.tradeType}
            onValueChange={(value: "Buy" | "Sell") => setFormData({ ...formData, tradeType: value })}
          >
            <SelectTrigger className="glass">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Buy">Buy</SelectItem>
              <SelectItem value="Sell">Sell</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="entryPrice">Entry Price</Label>
          <Input
            id="entryPrice"
            type="number"
            step="0.00001"
            value={formData.entryPrice || ""}
            onChange={(e) => setFormData({ ...formData, entryPrice: parseFloat(e.target.value) || 0 })}
            className="glass"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="exitPrice">Exit Price</Label>
          <Input
            id="exitPrice"
            type="number"
            step="0.00001"
            value={formData.exitPrice || ""}
            onChange={(e) => setFormData({ ...formData, exitPrice: parseFloat(e.target.value) || 0 })}
            className="glass"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="reason" className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" />
          Reason for Trade
        </Label>
        <Input
          id="reason"
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          className="glass"
          placeholder="e.g., Support level bounce, trend continuation..."
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="comments">Comments (Optional)</Label>
        <Textarea
          id="comments"
          value={formData.comments}
          onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
          className="glass min-h-24"
          placeholder="Additional notes about the trade..."
        />
      </div>

      <div className="glass-card p-4 bg-primary/5">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Calculated Result:</span>
          <span className={`text-xl font-bold ${formData.result >= 0 ? "text-success" : "text-destructive"}`}>
            {formData.result.toFixed(2)} pips
          </span>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <Button
          type="submit"
          className="flex-1 gradient-primary hover:scale-105 transition-transform font-semibold"
        >
          {entry ? "Update Trade" : "Add Trade"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};
