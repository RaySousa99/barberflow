'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import LoadingSpinner from "@/components/ui/loading-spinner";

const DAYS_OF_WEEK = [
  { id: "1", label: "Segunda" },
  { id: "2", label: "Terça" },
  { id: "3", label: "Quarta" },
  { id: "4", label: "Quinta" },
  { id: "5", label: "Sexta" },
  { id: "6", label: "Sábado" },
  { id: "0", label: "Domingo" },
];

export default function AvailabilityForm({ open, onClose, onSave, loading }: { 
  open: boolean, 
  onClose: () => void, 
  onSave: (data: any) => void, 
  loading: boolean 
}) {
  const [formData, setFormData] = useState({
    selectedDays: ["2", "3", "4", "5", "6"],
    start_time: "09:00",
    lunch_start: "12:00",
    lunch_end: "13:30",
    end_time: "19:00",
    interval_minutes: 30,
  });

  const toggleDay = (dayId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedDays: prev.selectedDays.includes(dayId)
        ? prev.selectedDays.filter(id => id !== dayId)
        : [...prev.selectedDays, dayId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-zinc-950 border-zinc-800 max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-white text-xl">Configurar Escala de Trabalho</DialogTitle>
          <DialogDescription className="text-zinc-400">
            Defina sua rotina semanal. Isso gerará sua agenda para os próximos 30 dias.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-3">
            <Label className="text-zinc-300">Dias de Trabalho</Label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {DAYS_OF_WEEK.map((day) => (
                <div key={day.id} className="flex items-center space-x-2 bg-zinc-900 p-2 rounded-lg border border-zinc-800">
                  <Checkbox 
                    id={`day-${day.id}`} 
                    checked={formData.selectedDays.includes(day.id)}
                    onCheckedChange={() => toggleDay(day.id)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <label htmlFor={`day-${day.id}`} className="text-sm text-zinc-300 cursor-pointer select-none">
                    {day.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-zinc-300 text-xs uppercase tracking-wider">Início do Expediente</Label>
              <Input
                type="time"
                value={formData.start_time}
                onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                className="bg-zinc-900 border-zinc-800"
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300 text-xs uppercase tracking-wider">Fim do Expediente</Label>
              <Input
                type="time"
                value={formData.end_time}
                onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                className="bg-zinc-900 border-zinc-800"
                required
              />
            </div>
          </div>

          <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl space-y-4">
            <h4 className="text-primary text-sm font-medium">Intervalo de Almoço</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-400 text-xs">Início do Almoço</Label>
                <Input
                  type="time"
                  value={formData.lunch_start}
                  onChange={(e) => setFormData({ ...formData, lunch_start: e.target.value })}
                  className="bg-zinc-950 border-zinc-800"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-400 text-xs">Fim do Almoço</Label>
                <Input
                  type="time"
                  value={formData.lunch_end}
                  onChange={(e) => setFormData({ ...formData, lunch_end: e.target.value })}
                  className="bg-zinc-950 border-zinc-800"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">Intervalo entre Cortes (minutos)</Label>
            <Input
              type="number"
              value={formData.interval_minutes}
              onChange={(e) => setFormData({ ...formData, interval_minutes: parseInt(e.target.value) || 0 })}
              className="bg-zinc-900 border-zinc-800"
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-zinc-700 hover:bg-zinc-900"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
              disabled={loading || formData.selectedDays.length === 0}
            >
              {loading ? <LoadingSpinner size="sm" className="text-current" /> : "Gerar Agenda 30 Dias"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}