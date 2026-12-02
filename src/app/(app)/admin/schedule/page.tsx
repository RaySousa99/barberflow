'use client';

import { useState, useEffect, useMemo } from "react";
import PageHeader from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Trash2, 
  Settings, 
  Coffee, 
  ChevronRight, 
  ChevronLeft,
  CheckSquare,
  Square,
  AlertTriangle
} from "lucide-react";
import { format, parseISO, addDays, isSameMonth } from "date-fns";
import { ptBR } from "date-fns/locale";
import AvailabilityForm from "@/components/admin/AvailabilityForm";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Checkbox } from "@/components/ui/checkbox";

export default function AdminSchedulePage() {
  const [availabilities, setAvailabilities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentViewMonth, setCurrentViewMonth] = useState(new Date());
  
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('barber_availabilities');
    if (saved) {
      setAvailabilities(JSON.parse(saved));
    }
    setIsLoading(false);
  }, []);

  const saveToStorage = (data: any[]) => {
    setAvailabilities(data);
    localStorage.setItem('barber_availabilities', JSON.stringify(data));
  };

  const handleBulkSave = async (settings: any) => {
    setIsSaving(true);
    const newAvailabilities: any[] = [...availabilities];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const currentDate = addDays(today, i);
      const dateStr = format(currentDate, "yyyy-MM-dd");
      const dayOfWeek = currentDate.getDay().toString();

      if (settings.selectedDays.includes(dayOfWeek)) {
        const filtered = newAvailabilities.filter(a => a.date !== dateStr);
        filtered.push({
          id: `${dateStr}-${Date.now()}`,
          date: dateStr,
          start_time: settings.start_time,
          end_time: settings.end_time,
          lunch_start: settings.lunch_start,
          lunch_end: settings.lunch_end,
          interval_minutes: settings.interval_minutes,
          is_open: true
        });
        newAvailabilities.splice(0, newAvailabilities.length, ...filtered);
      }
    }

    setTimeout(() => {
      saveToStorage(newAvailabilities);
      setIsSaving(false);
      setIsFormOpen(false);
    }, 1000);
  };

  const handleDeleteOne = (id: string) => {
    const updated = availabilities.filter(a => a.id !== id);
    saveToStorage(updated);
    setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
  };

  const handleDeleteSelected = () => {
    const updated = availabilities.filter(a => !selectedIds.includes(a.id));
    saveToStorage(updated);
    setSelectedIds([]);
  };

  const handleClearAll = () => {
    saveToStorage([]);
    setSelectedIds([]);
  };

  const toggleSelectAll = (monthAvailabilities: any[]) => {
    const monthIds = monthAvailabilities.map(a => a.id);
    const allSelected = monthIds.every(id => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds(prev => prev.filter(id => !monthIds.includes(id)));
    } else {
      setSelectedIds(prev => [...new Set([...prev, ...monthIds])]);
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const groupedAvailabilities = useMemo(() => {
    const filtered = availabilities.filter(a => isSameMonth(parseISO(a.date), currentViewMonth));
    return filtered.sort((a, b) => a.date.localeCompare(b.date));
  }, [availabilities, currentViewMonth]);

  const nextMonth = () => setCurrentViewMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  const prevMonth = () => setCurrentViewMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <PageHeader title="Gerenciar Agenda" subtitle="Organize sua escala de trabalho e disponibilidade.">
        <div className="flex gap-2">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="border-red-500/30 text-red-500 hover:bg-red-500/10">Limpar Tudo</Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-zinc-950 border-zinc-800">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  Limpar toda a agenda?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-zinc-400">Esta ação não pode ser desfeita.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-zinc-900 border-zinc-800 text-white">Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handleClearAll} className="bg-red-500 text-white hover:bg-red-600">Sim, Limpar Tudo</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <Button onClick={() => setIsFormOpen(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            <Settings className="w-4 h-4 mr-2" />
            Configurar Escala
          </Button>
        </div>
      </PageHeader>

      <div className="flex items-center justify-between bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={prevMonth} className="text-zinc-400 hover:text-white"><ChevronLeft className="w-5 h-5" /></Button>
          <h2 className="text-xl font-bold text-white capitalize min-w-[150px] text-center">{format(currentViewMonth, "MMMM yyyy", { locale: ptBR })}</h2>
          <Button variant="ghost" size="icon" onClick={nextMonth} className="text-zinc-400 hover:text-white"><ChevronRight className="w-5 h-5" /></Button>
        </div>
        <div className="flex items-center gap-4">
          {selectedIds.length > 0 && <Button size="sm" variant="destructive" onClick={handleDeleteSelected}>Excluir ({selectedIds.length})</Button>}
          <Button variant="ghost" size="sm" onClick={() => toggleSelectAll(groupedAvailabilities)} className="text-zinc-400 hover:text-primary">
            {groupedAvailabilities.length > 0 && groupedAvailabilities.every(a => selectedIds.includes(a.id)) ? <><CheckSquare className="w-4 h-4 mr-2" /> Desmarcar</> : <><Square className="w-4 h-4 mr-2" /> Selecionar</>}
          </Button>
        </div>
      </div>

      {isLoading ? <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div> : groupedAvailabilities.length === 0 ? (
        <div className="bg-zinc-900/30 border border-dashed border-zinc-800 rounded-3xl p-20 text-center">
          <CalendarIcon className="w-16 h-16 text-zinc-800 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-zinc-400 mb-2">Nenhum dia configurado</h3>
        </div>
      ) : (
        <div className="grid gap-3">
          {groupedAvailabilities.map(day => {
            const isSelected = selectedIds.includes(day.id);
            return (
              <div key={day.id} className={cn("bg-zinc-900/40 border rounded-2xl p-4 flex items-center justify-between gap-4 transition-all group", isSelected ? "border-primary/50 bg-primary/5" : "border-zinc-800 hover:border-zinc-700")}>
                <div className="flex items-center gap-4">
                  <Checkbox checked={isSelected} onCheckedChange={() => toggleSelectOne(day.id)} className="border-zinc-700 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <div className="w-14 h-14 rounded-2xl bg-zinc-800/50 flex flex-col items-center justify-center text-zinc-400 group-hover:text-primary transition-colors">
                    <span className="text-[10px] uppercase font-bold">{format(parseISO(day.date), "EEE", { locale: ptBR })}</span>
                    <span className="text-xl font-black">{format(parseISO(day.date), "dd")}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white capitalize text-sm">{format(parseISO(day.date), "EEEE", { locale: ptBR })}</h3>
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-1">
                      <span className="flex items-center gap-1.5 text-zinc-400 text-xs"><Clock className="w-3.5 h-3.5 text-primary/70" />{day.start_time} - {day.end_time}</span>
                      <span className="flex items-center gap-1.5 text-zinc-500 text-xs"><Coffee className="w-3.5 h-3.5" />Almoço: {day.lunch_start} - {day.lunch_end}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-block text-[10px] text-zinc-600 bg-zinc-800/50 px-2 py-1 rounded-md uppercase font-bold">{day.interval_minutes}m/corte</span>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteOne(day.id)} className="text-zinc-600 hover:text-red-400 hover:bg-red-400/10 h-9 w-9"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AvailabilityForm open={isFormOpen} onClose={() => setIsFormOpen(false)} onSave={handleBulkSave} loading={isSaving} />
    </div>
  );
}
