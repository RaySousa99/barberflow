'use client';

import { useState, useEffect } from "react";
import PageHeader from "@/components/common/PageHeader";
import AppointmentCard from "@/components/admin/AppointmentCard";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { mockAppointments, mockCombos } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    // Simula carregamento de dados
    setTimeout(() => {
        setAppointments(mockAppointments);
        setIsLoading(false);
    }, 500);
  }, []);

  const handleStatusChange = (id: number, newStatus: string) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === id ? { ...apt, status: newStatus } : apt
    ));
    // Toast removido para seguir regra de apenas erros
  };

  const handleAddCombo = (id: number, comboId: string) => {
    const combo = mockCombos.find(c => c.id === comboId);
    if (!combo) return;

    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        return {
          ...apt,
          combo_id: combo.id,
          combo_name: combo.name,
          total: (apt.total || 0) + combo.price
        };
      }
      return apt;
    }));
    // Toast removido para seguir regra de apenas erros
  };

  const filteredAppointments = appointments.filter(apt => 
    apt.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    apt.client_code.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => {
    const dateComp = b.date.localeCompare(a.date);
    if (dateComp !== 0) return dateComp;
    return a.time.localeCompare(b.time);
  });

  return (
    <div>
      <PageHeader 
        title="Gerenciar Agendamentos" 
        subtitle="Visualize e gerencie todos os agendamentos da barbearia."
      >
        <div className="relative w-full sm:w-64 mt-4 sm:mt-0">
          <Input
            placeholder="Buscar por nome ou código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-zinc-900 border-zinc-800 pl-10"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        </div>
      </PageHeader>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-12 text-center">
          <p className="text-zinc-500">Nenhum agendamento encontrado.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredAppointments.map(apt => (
            <AppointmentCard
              key={apt.id}
              appointment={apt}
              combos={mockCombos}
              onStatusChange={handleStatusChange}
              onAddCombo={handleAddCombo}
              loading={false}
            />
          ))}
        </div>
      )}
    </div>
  );
}
