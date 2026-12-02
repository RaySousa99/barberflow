'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Calendar, 
  DollarSign, 
  Users, 
  Scissors, 
  TrendingUp,
  Clock,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { format, startOfMonth, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import PageHeader from "@/components/common/PageHeader";
import StatCard from "@/components/common/StatCard";
import StatusBadge from "@/components/ui/StatusBadge";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { mockAppointments } from "@/lib/mock-data";

const mockUser = {
  full_name: 'Admin',
};

const mockOrders: any[] = [];

export default function AdminDashboardPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
        setAppointments(mockAppointments);
        setOrders(mockOrders);
        setIsLoading(false);
    }, 500);
  }, []);

  const today = format(new Date(), "yyyy-MM-dd");
  const monthStart = startOfMonth(new Date());

  const todayAppointments = appointments.filter(a => a.date === today);
  const confirmedToday = todayAppointments.filter(a => ["confirmed", "paid", "completed"].includes(a.status));
  
  const monthlyRevenue = appointments
    .filter(a => parseISO(a.date) >= monthStart && ["paid", "confirmed", "completed"].includes(a.status))
    .reduce((sum, a) => sum + (a.total || 0), 0);

  const totalMonthlyRevenue = monthlyRevenue;

  const uniqueClients = new Set(appointments.map(a => a.client_id)).size;

  const recentAppointments = appointments
    .filter(a => a.date >= today)
    .sort((a, b) => {
      if (a.date === b.date) return a.time.localeCompare(b.time);
      return a.date.localeCompare(b.date);
    })
    .slice(0, 5);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader 
        title="Dashboard" 
        subtitle={`Bem-vindo, ${mockUser?.full_name}`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Agendamentos Hoje"
          value={confirmedToday.length}
          subtitle={`${todayAppointments.length} total`}
          icon={Calendar}
        />
        <StatCard
          title="Receita do Mês"
          value={`R$ ${totalMonthlyRevenue.toFixed(2)}`}
          icon={DollarSign}
        />
        <StatCard
          title="Clientes Únicos"
          value={uniqueClients.toString()}
          icon={Users}
        />
        <StatCard
          title="Total Agendamentos"
          value={appointments.length.toString()}
          icon={Scissors}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Agenda de Hoje</h2>
            <Link href="/admin/appointments">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                Ver todos
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          {todayAppointments.length === 0 ? (
            <p className="text-zinc-500 text-center py-8">Nenhum agendamento para hoje</p>
          ) : (
            <div className="space-y-3">
              {todayAppointments
                .sort((a, b) => a.time.localeCompare(b.time))
                .map(apt => (
                  <div
                    key={apt.id}
                    className="flex items-center gap-4 p-3 bg-zinc-800/50 rounded-lg"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white truncate">{apt.client_name}</p>
                      <p className="text-zinc-500 text-sm">{apt.service_name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">{apt.time}</p>
                      <StatusBadge status={apt.status as any} />
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Próximos Agendamentos</h2>
            <Link href="/admin/schedule">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                Gerenciar agenda
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          {recentAppointments.length === 0 ? (
            <p className="text-zinc-500 text-center py-8">Nenhum agendamento futuro</p>
          ) : (
            <div className="space-y-3">
              {recentAppointments.map(apt => (
                <div
                  key={apt.id}
                  className="flex items-center gap-4 p-3 bg-zinc-800/50 rounded-lg"
                >
                  <div className="text-center min-w-[60px]">
                    <p className="text-2xl font-bold text-white">
                      {format(parseISO(apt.date), "dd")}
                    </p>
                    <p className="text-xs text-zinc-500 uppercase">
                      {format(parseISO(apt.date), "MMM", { locale: ptBR })}
                    </p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white truncate">{apt.client_name}</p>
                    <p className="text-zinc-500 text-sm">
                      {apt.time} - {apt.service_name}
                    </p>
                  </div>
                  <StatusBadge status={apt.status as any} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link href="/admin/services">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-primary/50 transition-colors text-center">
            <Scissors className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-white font-medium">Serviços</p>
          </div>
        </Link>
        <Link href="/admin/combos">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-primary/50 transition-colors text-center">
            <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-white font-medium">Combos</p>
          </div>
        </Link>
        <Link href="/admin/products">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-primary/50 transition-colors text-center">
            <DollarSign className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-white font-medium">Produtos</p>
          </div>
        </Link>
        <Link href="/admin/clients">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-primary/50 transition-colors text-center">
            <Users className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-white font-medium">Clientes</p>
          </div>
        </Link>
      </div>
    </div>
  );
}