'use client';

import { useState, useEffect } from "react";
import PageHeader from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus, Edit2, Trash2, Scissors, Clock } from "lucide-react";
import ServiceForm from "@/components/admin/ServiceForm";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { services as initialServices } from "@/lib/mock-data";
import Image from "next/image";

export default function AdminServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('barber_services');
    if (saved) {
      setServices(JSON.parse(saved));
    } else {
      setServices(initialServices.map(s => ({ ...s, active: true })));
    }
    setIsLoading(false);
  }, []);

  const handleSave = async (data: any) => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    let updatedServices;
    if (editingService) {
      updatedServices = services.map(s => s.id === data.id ? data : s);
    } else {
      updatedServices = [...services, data];
    }

    setServices(updatedServices);
    localStorage.setItem('barber_services', JSON.stringify(updatedServices));
    setIsSaving(false);
    setIsFormOpen(false);
    setEditingService(null);
    // Notificação removida
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja excluir este serviço?")) {
      const updated = services.filter(s => s.id !== id);
      setServices(updated);
      localStorage.setItem('barber_services', JSON.stringify(updated));
    }
  };

  const handleEdit = (service: any) => {
    setEditingService(service);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingService(null);
    setIsFormOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader 
        title="Gerenciar Serviços" 
        subtitle="Adicione, edite ou remova serviços do seu catálogo."
      >
        <Button 
          onClick={handleAddNew}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Serviço
        </Button>
      </PageHeader>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : services.length === 0 ? (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-16 text-center">
          <Scissors className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Nenhum serviço cadastrado</h3>
          <p className="text-zinc-500 mb-8 max-w-sm mx-auto">
            Comece adicionando seu primeiro serviço para que seus clientes possam agendar.
          </p>
          <Button onClick={handleAddNew} variant="outline" className="border-zinc-800 text-zinc-300">
            Adicionar Primeiro Serviço
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => (
            <div 
              key={service.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden group hover:border-primary/30 transition-all"
            >
              <div className="h-40 bg-zinc-800 relative">
                {service.image_url ? (
                  <Image 
                    src={service.image_url} 
                    alt={service.name} 
                    fill 
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity" 
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Scissors className="w-12 h-12 text-zinc-700" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    service.active ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-red-500/20 text-red-500 border border-red-500/30'
                  }`}>
                    {service.active ? 'Ativo' : 'Inativo'}
                  </div>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-white text-lg truncate flex-1 pr-2">{service.name}</h3>
                  <span className="text-primary font-bold">R$ {service.price?.toFixed(2)}</span>
                </div>
                
                <p className="text-zinc-400 text-sm line-clamp-2 mb-4 h-10">
                  {service.description || "Sem descrição disponível."}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-sm">
                    <Clock className="w-4 h-4" />
                    {service.duration_minutes} min
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleEdit(service)}
                      className="text-zinc-400 hover:text-white hover:bg-zinc-800"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDelete(service.id)}
                      className="text-zinc-400 hover:text-red-400 hover:bg-red-400/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ServiceForm
        open={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingService(null);
        }}
        service={editingService}
        onSave={handleSave}
        loading={isSaving}
      />
    </div>
  );
}
