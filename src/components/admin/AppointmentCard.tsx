'use client';

import { Calendar, Clock, User, Phone, Scissors, Package, CreditCard } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatusBadge from "@/components/ui/StatusBadge";
import { format, parseISO } from "date-fns";

export default function AppointmentCard({ 
  appointment, 
  combos = [], 
  onStatusChange, 
  onAddCombo,
  loading 
}: {
  appointment: any;
  combos?: any[];
  onStatusChange: (id: number, status: string) => void;
  onAddCombo: (id: number, comboId: string) => void;
  loading?: boolean;
}) {
  const dateObj = typeof appointment.date === 'string' ? parseISO(appointment.date) : appointment.date;

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 hover:border-primary/30 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-white">{appointment.client_name}</h3>
              <p className="text-zinc-500 text-sm">Código: {appointment.client_code}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-zinc-400">
              <Calendar className="w-4 h-4" />
              <span>{format(dateObj, "dd/MM/yyyy")}</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Clock className="w-4 h-4" />
              <span>{appointment.time}</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Phone className="w-4 h-4" />
              <span>{appointment.client_phone || "Não informado"}</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <CreditCard className="w-4 h-4" />
              <span className="capitalize">{appointment.payment_method || "Não definido"}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-zinc-800 rounded-full text-sm">
              <Scissors className="w-3.5 h-3.5 text-primary" />
              <span className="text-zinc-300">{appointment.service_name}</span>
            </div>
            {appointment.combo_name && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-primary/20 rounded-full text-sm">
                <Package className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary-foreground">{appointment.combo_name}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <StatusBadge status={appointment.status} />
          
          <p className="text-xl font-bold text-primary">
            R$ {appointment.total?.toFixed(2)}
          </p>

          <div className="flex flex-wrap gap-2">
            <Select
              value={appointment.status}
              onValueChange={(value) => onStatusChange(appointment.id, value)}
              disabled={loading}
            >
              <SelectTrigger className="w-36 bg-zinc-900 border-zinc-700 h-8 text-xs">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800">
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="awaiting_payment">Aguard. Pagamento</SelectItem>
                <SelectItem value="paid">Pago</SelectItem>
                <SelectItem value="confirmed">Confirmado</SelectItem>
                <SelectItem value="completed">Concluído</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
              </SelectContent>
            </Select>

            {!appointment.combo_id && combos.length > 0 && (
              <Select
                onValueChange={(comboId) => onAddCombo(appointment.id, comboId)}
                disabled={loading}
              >
                <SelectTrigger className="w-36 bg-zinc-900 border-zinc-700 h-8 text-xs">
                  <SelectValue placeholder="+ Combo" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  {combos.filter(c => c.active).map(combo => (
                    <SelectItem key={combo.id} value={combo.id}>
                      {combo.name} - R$ {combo.price?.toFixed(2)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}