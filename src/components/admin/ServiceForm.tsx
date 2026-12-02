'use client';

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Upload, X } from "lucide-react";
import Image from "next/image";

export default function ServiceForm({ open, onClose, service, onSave, loading }: {
  open: boolean;
  onClose: () => void;
  service: any;
  onSave: (data: any) => void;
  loading: boolean;
}) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    duration_minutes: "",
    description: "",
    image_url: "",
    active: true
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (service) {
      setFormData({
        name: service.name || "",
        price: service.price?.toString() || "",
        duration_minutes: service.duration_minutes?.toString() || "",
        description: service.description || "",
        image_url: service.image_url || "",
        active: service.active !== false
      });
    } else {
      setFormData({
        name: "",
        price: "",
        duration_minutes: "",
        description: "",
        image_url: "",
        active: true
      });
    }
  }, [service, open]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image_url: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image_url: "" }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: service?.id || Date.now(),
      price: parseFloat(formData.price) || 0,
      duration_minutes: parseInt(formData.duration_minutes) || 30
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-zinc-950 border-zinc-800 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white">
            {service ? "Editar Serviço" : "Novo Serviço"}
          </DialogTitle>
          <DialogDescription className="text-zinc-400">
            Preencha os dados abaixo para {service ? "atualizar o" : "cadastrar um novo"} serviço.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div>
            <Label className="text-zinc-300">Foto do Serviço</Label>
            <div className="mt-2 flex flex-col items-center gap-4">
              {formData.image_url ? (
                <div className="relative w-full h-40 rounded-xl overflow-hidden border border-zinc-800">
                  <Image 
                    src={formData.image_url} 
                    alt="Preview" 
                    fill 
                    className="object-cover"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-8 w-8 rounded-full"
                    onClick={removeImage}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div 
                  className="w-full h-40 rounded-xl border-2 border-dashed border-zinc-800 bg-zinc-900/50 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-8 h-8 text-zinc-500 mb-2" />
                  <span className="text-sm text-zinc-400">Clique para enviar uma foto</span>
                </div>
              )}
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div>
            <Label className="text-zinc-300">Nome *</Label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: Corte Degradê"
              className="bg-zinc-900 border-zinc-800 mt-1"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-zinc-300">Preço (R$) *</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="45.00"
                className="bg-zinc-900 border-zinc-800 mt-1"
                required
              />
            </div>
            <div>
              <Label className="text-zinc-300">Duração (min) *</Label>
              <Input
                type="number"
                value={formData.duration_minutes}
                onChange={(e) => setFormData({ ...formData, duration_minutes: e.target.value })}
                placeholder="30"
                className="bg-zinc-900 border-zinc-800 mt-1"
                required
              />
            </div>
          </div>

          <div>
            <Label className="text-zinc-300">Descrição</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descrição do serviço..."
              className="bg-zinc-900 border-zinc-800 mt-1 h-20"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-lg border border-zinc-800">
            <Label className="text-zinc-300 cursor-pointer" htmlFor="service-active">Ativo para Agendamento</Label>
            <Switch
              id="service-active"
              checked={formData.active}
              onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
              className="data-[state=checked]:bg-primary"
            />
          </div>

          <div className="flex gap-3 pt-4">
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
              disabled={loading}
            >
              {loading ? <LoadingSpinner size="sm" className="text-current" /> : "Salvar Serviço"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}