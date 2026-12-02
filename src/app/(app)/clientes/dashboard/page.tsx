'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { mockAppointments } from "@/lib/mock-data";
import { Calendar, Clock, Scissors, Package, Plus, CalendarX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format, parseISO, isBefore, startOfToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import LoadingSpinner from "@/components/ui/loading-spinner";

export default function DashboardPage() {
  const [filter, setFilter] = useState("upcoming");
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simula o carregamento de dados
    setTimeout(() => {
      setAppointments(mockAppointments);
      setIsLoading(false);
    }, 500);
  }, []);

  const today = startOfToday();
  
  const filteredAppointments = appointments.filter(apt => {
    if (typeof apt.date !== 'string') return false;
    
    try {
      const aptDate = parseISO(apt.date);
      if (filter === "upcoming") {
        return !isBefore(aptDate, today) && !["cancelled", "completed"].includes(apt.status);
      } else if (filter === "past") {
        return isBefore(aptDate, today) || ["completed"].includes(apt.status);
      } else if (filter === "cancelled") {
        return apt.status === "cancelled";
      }
    } catch(e) {
      return false;
    }
    return true;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader 
        title="Meus Agendamentos" 
        subtitle="Acompanhe seus horários marcados e histórico"
      >
        <Link href="/clientes/booking">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Novo Agendamento
          </Button>
        </Link>
      </PageHeader>

      <Tabs value={filter} onValueChange={setFilter} className="mb-6">
        <TabsList className="bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="upcoming" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Próximos
          </TabsTrigger>
          <TabsTrigger value="past" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Anteriores
          </TabsTrigger>
          <TabsTrigger value="cancelled" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Cancelados
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {isLoading ? (
        <div className="text-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="py-12">
          <EmptyState
            icon={CalendarX}
            title={filter === "upcoming" ? "Nenhum agendamento futuro" : "Nenhum agendamento encontrado"}
            description={filter === "upcoming" ? "Que tal agendar seu próximo corte?" : "Você não tem agendamentos nesta categoria"}
            action={
              filter === "upcoming" && (
                <Link href="/clientes/booking">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Plus className="w-4 h-4 mr-2" />
                    Agendar Agora
                  </Button>
                </Link>
              )
            }
          />
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map(apt => (
            <div 
              key={apt.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 hover:border-primary/30 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Scissors className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{apt.service_name}</h3>
                      {apt.combo_name && (
                        <div className="flex items-center gap-1 text-purple-400 text-sm">
                          <Package className="w-3.5 h-3.5" />
                          <span>+ {apt.combo_name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Calendar className="w-4 h-4" />
                      <span className="capitalize">
                        {format(parseISO(apt.date), "EEEE, dd 'de' MMMM", { locale: ptBR })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Clock className="w-4 h-4" />
                      <span>{apt.time}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-2">
                  <StatusBadge status={apt.status as any} />
                  <p className="text-xl font-bold text-primary">
                    R$ {apt.total?.toFixed(2)}
                  </p>
                  {apt.payment_method && (
                    <span className="text-zinc-500 text-xs capitalize">
                      Pago via {apt.payment_method === "pix" ? "PIX" : "Cartão"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
