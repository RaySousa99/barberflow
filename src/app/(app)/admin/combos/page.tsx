'use client';

import { useState, useEffect } from "react";
import PageHeader from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus, Edit2, Trash2, Package, TrendingUp } from "lucide-react";
import ComboForm from "@/components/admin/ComboForm";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { mockCombos as initialCombos } from "@/lib/mock-data";
import Image from "next/image";

export default function AdminCombosPage() {
  const [combos, setCombos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCombo, setEditingCombo] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('barber_combos');
    if (saved) {
      setCombos(JSON.parse(saved));
    } else {
      setCombos(initialCombos);
    }
    setIsLoading(false);
  }, []);

  const handleSave = async (data: any) => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    let updatedCombos;
    if (editingCombo) {
      updatedCombos = combos.map(c => c.id === data.id ? data : c);
    } else {
      updatedCombos = [...combos, data];
    }

    setCombos(updatedCombos);
    localStorage.setItem('barber_combos', JSON.stringify(updatedCombos));
    setIsSaving(false);
    setIsFormOpen(false);
    setEditingCombo(null);
    // Notificação removida conforme solicitado
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este combo?")) {
      const updated = combos.filter(c => c.id !== id);
      setCombos(updated);
      localStorage.setItem('barber_combos', JSON.stringify(updated));
    }
  };

  const handleEdit = (combo: any) => {
    setEditingCombo(combo);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingCombo(null);
    setIsFormOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader 
        title="Gerenciar Combos" 
        subtitle="Crie e gerencie pacotes de serviços com preços especiais."
      >
        <Button 
          onClick={handleAddNew}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Combo
        </Button>
      </PageHeader>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : combos.length === 0 ? (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-16 text-center">
          <Package className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Nenhum combo cadastrado</h3>
          <p className="text-zinc-500 mb-8 max-w-sm mx-auto">
            Crie seu primeiro combo para oferecer pacotes de serviços atrativos aos seus clientes.
          </p>
          <Button onClick={handleAddNew} variant="outline" className="border-zinc-800 text-zinc-300">
            Adicionar Primeiro Combo
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {combos.map(combo => (
            <div 
              key={combo.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden group hover:border-primary/30 transition-all"
            >
              <div className="h-40 bg-zinc-800 relative">
                {combo.image_url ? (
                  <Image 
                    src={combo.image_url} 
                    alt={combo.name} 
                    fill 
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity" 
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
                    <TrendingUp className="w-12 h-12 text-primary/20" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    combo.active ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-red-500/20 text-red-500 border border-red-500/30'
                  }`}>
                    {combo.active ? 'Ativo' : 'Inativo'}
                  </div>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-white text-lg truncate flex-1 pr-2">{combo.name}</h3>
                  <span className="text-primary font-bold">R$ {combo.price?.toFixed(2)}</span>
                </div>
                
                <p className="text-zinc-400 text-sm line-clamp-2 mb-4 h-10">
                  {combo.description || "Sem descrição disponível."}
                </p>

                <div className="flex items-center justify-end pt-4 border-t border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleEdit(combo)}
                      className="text-zinc-400 hover:text-white hover:bg-zinc-800"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDelete(combo.id)}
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

      <ComboForm
        open={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCombo(null);
        }}
        combo={editingCombo}
        onSave={handleSave}
        loading={isSaving}
      />
    </div>
  );
}
