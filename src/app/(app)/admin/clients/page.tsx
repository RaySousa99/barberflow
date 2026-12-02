'use client';

import { useState, useEffect } from "react";
import { Users, Search, Mail, Phone, Calendar, Hash, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { mockAppointments } from "@/lib/mock-data";

export default function AdminClientsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [clients, setClients] = useState<any[]>([]);

  useEffect(() => {
    // Simula o carregamento de dados e extração de clientes únicos dos agendamentos
    setTimeout(() => {
      const uniqueClientsMap = new Map();
      
      mockAppointments.forEach(apt => {
        if (!uniqueClientsMap.has(apt.client_id)) {
          uniqueClientsMap.set(apt.client_id, {
            id: apt.client_id,
            full_name: apt.client_name,
            client_code: apt.client_code,
            client_phone: apt.client_phone,
            email: `${apt.client_name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
            created_date: "2024-01-15T10:00:00Z" // Data fictícia de registro
          });
        }
      });

      setClients(Array.from(uniqueClientsMap.values()));
      setIsLoading(false);
    }, 600);
  }, []);

  const getClientStats = (clientId: string) => {
    const clientAppointments = mockAppointments.filter(a => a.client_id === clientId);
    const completed = clientAppointments.filter(a => ["completed", "confirmed", "paid"].includes(a.status)).length;
    const totalSpent = clientAppointments
      .filter(a => ["paid", "confirmed", "completed"].includes(a.status))
      .reduce((sum, a) => sum + (a.total || 0), 0);
    
    return { total: clientAppointments.length, completed, totalSpent };
  };

  const filteredClients = clients.filter(client => {
    const searchLower = searchTerm.toLowerCase();
    return (
      client.full_name?.toLowerCase().includes(searchLower) ||
      client.email?.toLowerCase().includes(searchLower) ||
      client.client_code?.toLowerCase().includes(searchLower) ||
      client.client_phone?.includes(searchTerm)
    );
  });

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader 
        title="Gerenciar Clientes" 
        subtitle={`${clients.length} clientes na sua base de dados.`}
      />

      {/* Search Bar */}
      <div className="relative mb-8">
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar por nome, e-mail, código ou telefone..."
          className="bg-zinc-900 border-zinc-800 pl-10 h-12 text-zinc-200 placeholder:text-zinc-600 focus:ring-primary/20"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredClients.length === 0 ? (
        <EmptyState
          icon={Users}
          title={searchTerm ? "Nenhum cliente encontrado" : "Nenhum cliente cadastrado"}
          description={searchTerm ? "Tente buscar por outro termo ou limpe o filtro." : "Seus clientes aparecerão aqui conforme realizarem agendamentos."}
        />
      ) : (
        <div className="grid gap-4">
          {filteredClients.map(client => {
            const stats = getClientStats(client.id);
            
            return (
              <div
                key={client.id}
                className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 hover:border-primary/30 transition-all group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/10 group-hover:bg-primary/20 transition-colors">
                      <span className="text-primary font-bold text-2xl">
                        {client.full_name?.charAt(0).toUpperCase() || "?"}
                      </span>
                    </div>
                    
                    <div className="space-y-1">
                      <h3 className="font-bold text-white text-xl group-hover:text-primary transition-colors">
                        {client.full_name}
                      </h3>
                      
                      <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
                        <div className="flex items-center gap-1.5 text-primary/80 font-mono text-sm bg-primary/5 px-2 py-0.5 rounded">
                          <Hash className="w-3.5 h-3.5" />
                          {client.client_code}
                        </div>
                        
                        <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
                          <Mail className="w-3.5 h-3.5 text-zinc-500" />
                          {client.email}
                        </div>
                        
                        {client.client_phone && (
                          <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
                            <Phone className="w-3.5 h-3.5 text-zinc-500" />
                            {client.client_phone}
                          </div>
                        )}
                        
                        <div className="flex items-center gap-1.5 text-zinc-500 text-sm">
                          <Calendar className="w-3.5 h-3.5" />
                          Cliente desde {format(parseISO(client.created_date), "dd/MM/yyyy", { locale: ptBR })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-8 lg:border-l lg:border-zinc-800 lg:pl-8">
                    <div className="text-center lg:text-left">
                      <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                        <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                        <span className="text-2xl font-black text-white">{stats.completed}</span>
                      </div>
                      <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider mt-0.5">Atendimentos</p>
                    </div>
                    
                    <div className="text-center lg:text-left min-w-[100px]">
                      <p className="text-2xl font-black text-primary">
                        R$ {stats.totalSpent.toFixed(0)}
                      </p>
                      <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider mt-0.5">Total gasto</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
