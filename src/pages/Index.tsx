import { useState, useEffect } from "react";
import { Plus, Download, LayoutGrid, Table as TableIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { StatsCard } from "@/components/StatsCard";
import { EntryCard } from "@/components/EntryCard";
import { EntryForm } from "@/components/EntryForm";
import { JournalEntry } from "@/types/journal";
import { loadEntries, saveEntries, exportToCSV } from "@/utils/storage";
import { calculateStats } from "@/utils/stats";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const Index = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  useEffect(() => {
    const loadedEntries = loadEntries();
    setEntries(loadedEntries);
  }, []);

  const handleAddEntry = (entryData: Omit<JournalEntry, "id"> | JournalEntry) => {
    let updatedEntries: JournalEntry[];
    
    if ("id" in entryData) {
      // Editing existing entry
      updatedEntries = entries.map((e) =>
        e.id === entryData.id ? entryData : e
      );
    } else {
      // Adding new entry
      const newEntry: JournalEntry = {
        ...entryData,
        id: Date.now().toString(),
      };
      updatedEntries = [newEntry, ...entries];
    }

    setEntries(updatedEntries);
    saveEntries(updatedEntries);
    setShowForm(false);
    setEditingEntry(null);
  };

  const handleEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    const updatedEntries = entries.filter((e) => e.id !== id);
    setEntries(updatedEntries);
    saveEntries(updatedEntries);
    setDeleteId(null);
    toast.success("Trade deleted successfully");
  };

  const handleExport = () => {
    if (entries.length === 0) {
      toast.error("No trades to export");
      return;
    }
    exportToCSV(entries);
    toast.success("Journal exported successfully!");
  };

  const stats = calculateStats(entries);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pb-12">
        <StatsCard stats={stats} />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-3xl font-bold text-foreground">Your Trades</h2>
          
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setViewMode(viewMode === "grid" ? "table" : "grid")}
              className="hover:scale-105 transition-transform"
            >
              {viewMode === "grid" ? (
                <TableIcon className="w-5 h-5" />
              ) : (
                <LayoutGrid className="w-5 h-5" />
              )}
            </Button>
            
            <Button
              variant="outline"
              onClick={handleExport}
              disabled={entries.length === 0}
              className="hover:scale-105 transition-transform"
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            
            <Button
              onClick={() => {
                setEditingEntry(null);
                setShowForm(true);
              }}
              className="gradient-primary hover:scale-105 transition-transform font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Trade
            </Button>
          </div>
        </div>

        {showForm ? (
          <EntryForm
            entry={editingEntry}
            onSubmit={handleAddEntry}
            onCancel={() => {
              setShowForm(false);
              setEditingEntry(null);
            }}
          />
        ) : entries.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 rounded-full gradient-primary mx-auto mb-6 flex items-center justify-center glow-primary">
                <Plus className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">Start Your Trading Journey</h3>
              <p className="text-muted-foreground mb-6">
                No trades yet. Add your first trade to start tracking your performance!
              </p>
              <Button
                onClick={() => setShowForm(true)}
                className="gradient-primary hover:scale-105 transition-transform font-semibold"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Trade
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {entries.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                onEdit={handleEdit}
                onDelete={(id) => setDeleteId(id)}
              />
            ))}
          </div>
        )}
      </main>

      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="glass-card border-destructive/20">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Trade?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this trade entry.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && handleDelete(deleteId)}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Index;
