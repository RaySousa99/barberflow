'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Edit, Ticket } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import PageHeader from "@/components/common/PageHeader";
import LoadingSpinner from "@/components/ui/loading-spinner";
import EmptyState from "@/components/common/EmptyState";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { mockCoupons as initialCoupons } from "@/lib/mock-data";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    code: "",
    discount_type: "percentage",
    discount_value: 0,
    min_purchase: 0,
    max_uses: null as number | null,
    valid_from: "",
    valid_until: "",
    active: true
  });

  useEffect(() => {
    const saved = localStorage.getItem('barber_coupons');
    if (saved) {
      setCoupons(JSON.parse(saved));
    } else {
      setCoupons(initialCoupons);
    }
    setIsLoading(false);
  }, []);

  const resetForm = () => {
    setFormData({
      code: "",
      discount_type: "percentage",
      discount_value: 0,
      min_purchase: 0,
      max_uses: null,
      valid_from: "",
      valid_until: "",
      active: true
    });
    setEditingCoupon(null);
  };

  const handleEdit = (coupon: any) => {
    setEditingCoupon(coupon);
    setFormData({
      ...coupon,
      max_uses: coupon.max_uses || null
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.code) {
      toast({ title: "Erro", description: "O código do cupom é obrigatório.", variant: "destructive" });
      return;
    }

    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    let updatedCoupons;
    if (editingCoupon) {
      updatedCoupons = coupons.map(c => c.id === editingCoupon.id ? { ...formData, id: c.id, used_count: c.used_count || 0 } : c);
    } else {
      const newCoupon = {
        ...formData,
        id: `cup_${Date.now()}`,
        used_count: 0
      };
      updatedCoupons = [newCoupon, ...coupons];
    }

    setCoupons(updatedCoupons);
    localStorage.setItem('barber_coupons', JSON.stringify(updatedCoupons));
    setIsSaving(false);
    setDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este cupom?")) {
      const updated = coupons.filter(c => c.id !== id);
      setCoupons(updated);
      localStorage.setItem('barber_coupons', JSON.stringify(updated));
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader
        title="Cupons de Desconto"
        subtitle="Gerencie ofertas e códigos promocionais para seus clientes."
      >
        <Button 
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold" 
          onClick={() => {
            resetForm();
            setDialogOpen(true);
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Cupom
        </Button>
      </PageHeader>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : coupons.length === 0 ? (
        <EmptyState
          icon={Ticket}
          title="Nenhum cupom cadastrado"
          description="Crie cupons de desconto para fidelizar seus clientes."
          action={
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Criar Primeiro Cupom
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coupons.map((coupon) => (
            <div key={coupon.id} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-primary/30 transition-all flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-black text-primary tracking-wider font-mono">{coupon.code}</h3>
                    {coupon.active ? (
                      <Badge className="bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/10">Ativo</Badge>
                    ) : (
                      <Badge className="bg-zinc-800 text-zinc-500 border-zinc-700 hover:bg-zinc-800">Inativo</Badge>
                    )}
                  </div>
                  <p className="text-3xl font-bold text-white">
                    {coupon.discount_type === "percentage" ? (
                      <>{coupon.discount_value}% OFF</>
                    ) : (
                      <>R$ {coupon.discount_value.toFixed(2)} OFF</>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex-1 space-y-2 text-sm text-zinc-400 mb-6">
                <div className="flex justify-between items-center py-2 border-b border-zinc-800/50">
                  <span>Mínimo de compra</span>
                  <span className="text-zinc-200">R$ {coupon.min_purchase?.toFixed(2) || "0,00"}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-800/50">
                  <span>Utilização</span>
                  <span className="text-zinc-200">
                    {coupon.max_uses ? `${coupon.used_count || 0} / ${coupon.max_uses}` : `${coupon.used_count || 0} (ilimitado)`}
                  </span>
                </div>
                {coupon.valid_until && (
                  <div className="flex justify-between items-center py-2 border-b border-zinc-800/50">
                    <span>Validade</span>
                    <span className="text-zinc-200">{new Date(coupon.valid_until).toLocaleDateString("pt-BR")}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(coupon)}
                  className="flex-1 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-300"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Editar
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(coupon.id)}
                  className="text-zinc-500 hover:text-red-400 hover:bg-red-400/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              {editingCoupon ? "Editar Cupom" : "Novo Cupom Promocional"}
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Configure as regras e benefícios do cupom.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 pt-4">
            <div>
              <Label className="text-zinc-300">Código do Cupom *</Label>
              <Input
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                className="bg-zinc-900 border-zinc-800 mt-1.5 uppercase font-mono font-bold tracking-widest h-12 text-lg focus:ring-primary/20"
                placeholder="EX: PROMO10"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-zinc-300">Tipo de Desconto</Label>
                <select
                  value={formData.discount_type}
                  onChange={(e) => setFormData({ ...formData, discount_type: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-md h-10 px-3 text-sm text-zinc-200 outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="percentage">Porcentagem (%)</option>
                  <option value="fixed">Valor Fixo (R$)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-zinc-300">Valor do Desconto</Label>
                <div className="relative">
                  <Input
                    type="number"
                    value={formData.discount_value}
                    onChange={(e) => setFormData({ ...formData, discount_value: parseFloat(e.target.value) || 0 })}
                    className="bg-zinc-900 border-zinc-800 pl-8"
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
                    {formData.discount_type === "percentage" ? "%" : "R$"}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-zinc-300">Compra Mínima (R$)</Label>
                <Input
                  type="number"
                  value={formData.min_purchase}
                  onChange={(e) => setFormData({ ...formData, min_purchase: parseFloat(e.target.value) || 0 })}
                  className="bg-zinc-900 border-zinc-800"
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-zinc-300">Limite de Usos</Label>
                <Input
                  type="number"
                  value={formData.max_uses || ""}
                  onChange={(e) => setFormData({ ...formData, max_uses: e.target.value ? parseInt(e.target.value) : null })}
                  className="bg-zinc-900 border-zinc-800"
                  placeholder="Ilimitado"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-zinc-300">Início da Validade</Label>
                <Input
                  type="date"
                  value={formData.valid_from}
                  onChange={(e) => setFormData({ ...formData, valid_from: e.target.value })}
                  className="bg-zinc-900 border-zinc-800"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-zinc-300">Fim da Validade</Label>
                <Input
                  type="date"
                  value={formData.valid_until}
                  onChange={(e) => setFormData({ ...formData, valid_until: e.target.value })}
                  className="bg-zinc-900 border-zinc-800"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <input 
                type="checkbox" 
                id="active" 
                checked={formData.active} 
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-primary focus:ring-primary/20"
              />
              <Label htmlFor="active" className="text-zinc-300 cursor-pointer">Cupom ativo e disponível para uso</Label>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
                className="flex-1 border-zinc-800 hover:bg-zinc-900"
              >
                Cancelar
              </Button>
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
              >
                {isSaving ? <LoadingSpinner size="sm" className="text-current" /> : "Salvar Cupom"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
