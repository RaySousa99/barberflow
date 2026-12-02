import { cn } from "@/lib/utils";

interface TimeSlotProps {
  time: string;
  selected: boolean;
  available: boolean;
  onSelect: (time: string) => void;
}

export default function TimeSlot({ time, selected, available, onSelect }: TimeSlotProps) {
  return (
    <button
      onClick={() => available && onSelect(time)}
      disabled={!available}
      className={cn(
        "px-4 py-3 rounded-lg border text-center font-medium transition-all duration-200",
        selected 
          ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20" 
          : available 
            ? "bg-zinc-900/50 border-zinc-800 text-white hover:border-primary/50" 
            : "bg-zinc-900/30 border-zinc-800/50 text-zinc-600 cursor-not-allowed line-through"
      )}
    >
      {time}
    </button>
  );
}