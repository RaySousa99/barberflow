import { Calendar, Clock, Scissors, Package } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function BookingSummary({ 
  service, 
  combo, 
  date, 
  time, 
  total 
}: {
  service: any,
  combo: any,
  date: Date | null,
  time: string | null,
  total: number
}) {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5">
      <h3 className="font-semibold text-white mb-4">Resumo do Agendamento</h3>
      
      <div className="space-y-4">
        {service && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Scissors className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Serviço</p>
              <p className="text-white font-medium">{service.name}</p>
              <p className="text-primary text-sm font-bold">R$ {service.price?.toFixed(2)}</p>
            </div>
          </div>
        )}

        {combo && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Package className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Combo</p>
              <p className="text-white font-medium">{combo.name}</p>
              <p className="text-primary text-sm font-bold">R$ {combo.price?.toFixed(2)}</p>
            </div>
          </div>
        )}

        {date && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Data</p>
              <p className="text-white font-medium capitalize">
                {format(new Date(date), "EEEE, dd 'de' MMMM", { locale: ptBR })}
              </p>
            </div>
          </div>
        )}

        {time && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Horário</p>
              <p className="text-white font-medium">{time}</p>
            </div>
          </div>
        )}
      </div>

      {total > 0 && (
        <div className="mt-6 pt-4 border-t border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">Total</span>
            <span className="text-2xl font-black text-primary">
              R$ {total.toFixed(2)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}