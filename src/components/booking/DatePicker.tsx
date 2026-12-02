'use client';

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, isBefore, startOfToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

export default function DatePicker({ 
  selectedDate, 
  onSelectDate, 
  availableDates = [] 
}: {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  availableDates: string[];
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const today = startOfToday();

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth)
  });

  const firstDayOfMonth = startOfMonth(currentMonth).getDay();
  const emptyDays = Array(firstDayOfMonth).fill(null);

  const isDateAvailable = (date: Date) => {
    return availableDates.some(d => isSameDay(new Date(d), date));
  };

  const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-zinc-400" />
        </button>
        <h3 className="font-semibold text-white capitalize">
          {format(currentMonth, "MMMM yyyy", { locale: ptBR })}
        </h3>
        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-zinc-400" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-xs font-medium text-zinc-500 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {emptyDays.map((_, index) => (
          <div key={`empty-${index}`} className="aspect-square" />
        ))}
        {days.map(day => {
          const available = isDateAvailable(day) && !isBefore(day, today);
          const selected = selectedDate && isSameDay(day, selectedDate);
          const current = isToday(day);

          return (
            <button
              key={day.toString()}
              onClick={() => available && onSelectDate(day)}
              disabled={!available}
              className={cn(
                "aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all",
                selected 
                  ? "bg-primary text-primary-foreground" 
                  : available 
                    ? "hover:bg-zinc-800 text-white" 
                    : "text-zinc-700 cursor-not-allowed",
                current && !selected && "ring-1 ring-primary/50"
              )}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>
    </div>
  );
}