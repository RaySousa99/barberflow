'use client';

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Upload, X } from "lucide-react";
import Image from "next/image";

const CATEGORIES = [
  { value: "pomada", label: "Pomada" },
  { value: "shampoo", label: "Shampoo" },
  { value: "barba", label: "Barba" },
  { value: "acessorio", label: "Acessório" },
  { value: "outro", label: "Outro" }
];

export default function ProductForm({ open, onClose, product, onSave, loading }: {
  open: boolean;
  onClose: () => void;
  product: any;
  onSave: (data: any) => void;
  loading: boolean;
}) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    image_url: "",
    stock: "",
    category: "outro",
    active: true
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        price: product.price?.toString() || "",
        description: product.description || "",
        image_url: product.image_url || "",
        stock: product.stock?.toString() || "0",
        category: product.category || "outro",
        active: product.active !== false
      });
    } else {
      setFormData({
        name: "",
        price: "",
        description: "",
        image_url: "",
        stock: "0",
        category: "outro",
        active: true
      });
    }
  }, [product, open]);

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
      id: product?.id || Date.now(),
      price: parseFloat(formData.price) || 0,
      stock: parseInt(formData.stock) || 0
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-zinc-950 border-zinc-800 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white">
            {product ? "Editar Produto" : "Novo Produto"}
          </DialogTitle>
          <DialogDescription className="text-zinc-400">
            Cadastre os itens para venda na sua barbearia.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div>
            <Label className="text-zinc-300">Foto do Produto</Label>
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
              placeholder="Ex: Pomada Efeito Matte"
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
              <Label className="text-zinc-300">Estoque *</Label>
              <Input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                placeholder="10"
                className="bg-zinc-900 border-zinc-800 mt-1"
                required
              />
            </div>
          </div>

          <div>
            <Label className="text-zinc-300">Categoria</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger className="bg-zinc-900 border-zinc-800 mt-1">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800">
                {CATEGORIES.map(cat => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-zinc-300">Descrição</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descreva as características do produto..."
              className="bg-zinc-900 border-zinc-800 mt-1 h-20"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-lg border border-zinc-800">
            <Label className="text-zinc-300 cursor-pointer" htmlFor="product-active">Disponível para Venda</Label>
            <Switch
              id="product-active"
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
              {loading ? <LoadingSpinner size="sm" className="text-current" /> : "Salvar Produto"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}