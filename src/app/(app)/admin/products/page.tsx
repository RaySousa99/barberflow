'use client';

import { useState, useEffect } from "react";
import PageHeader from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Plus, Edit2, Trash2, Package, Search, Filter } from "lucide-react";
import ProductForm from "@/components/admin/ProductForm";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { products as initialProducts } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Image from "next/image";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('barber_products');
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      setProducts(initialProducts.map(p => ({ ...p, active: true, stock: 10 })));
    }
    setIsLoading(false);
  }, []);

  const handleSave = async (data: any) => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    let updatedProducts;
    if (editingProduct) {
      updatedProducts = products.map(p => p.id === data.id ? data : p);
    } else {
      updatedProducts = [...products, data];
    }

    setProducts(updatedProducts);
    localStorage.setItem('barber_products', JSON.stringify(updatedProducts));
    setIsSaving(false);
    setIsFormOpen(false);
    setEditingProduct(null);
    // Notificação removida
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      localStorage.setItem('barber_products', JSON.stringify(updated));
    }
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader 
        title="Gerenciar Produtos" 
        subtitle="Controle seu estoque e venda de produtos."
      >
        <Button 
          onClick={handleAddNew}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Produto
        </Button>
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Input
            placeholder="Buscar por nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-zinc-900 border-zinc-800 pl-10"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-48 bg-zinc-900 border-zinc-800">
            <Filter className="w-4 h-4 mr-2 text-zinc-500" />
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-zinc-800">
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="pomada">Pomadas</SelectItem>
            <SelectItem value="shampoo">Shampoos</SelectItem>
            <SelectItem value="barba">Barba</SelectItem>
            <SelectItem value="acessorio">Acessórios</SelectItem>
            <SelectItem value="outro">Outros</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-16 text-center">
          <Package className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Nenhum produto encontrado</h3>
          <p className="text-zinc-500 mb-8 max-w-sm mx-auto">
            Ajuste seus filtros ou adicione novos produtos ao seu catálogo.
          </p>
          <Button onClick={handleAddNew} variant="outline" className="border-zinc-800 text-zinc-300">
            Adicionar Novo Produto
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div 
              key={product.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden group hover:border-primary/30 transition-all flex flex-col"
            >
              <div className="h-48 bg-zinc-800 relative">
                {product.image_url ? (
                  <Image 
                    src={product.image_url} 
                    alt={product.name} 
                    fill 
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                    <Package className="w-12 h-12 text-zinc-700" />
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    product.active ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-red-500/20 text-red-500 border border-red-500/30'
                  }`}>
                    {product.active ? 'Ativo' : 'Inativo'}
                  </div>
                </div>
                {product.stock <= 3 && product.active && (
                    <div className="absolute bottom-3 left-3">
                        <div className="px-2 py-1 rounded bg-primary text-primary-foreground text-[10px] font-bold uppercase">
                            Estoque Baixo
                        </div>
                    </div>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <div className="mb-2">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest">{product.category}</span>
                  <h3 className="font-bold text-white text-lg truncate">{product.name}</h3>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white font-bold">R$ {product.price?.toFixed(2)}</span>
                  <span className="text-zinc-500 text-xs">{product.stock} em estoque</span>
                </div>

                <div className="mt-auto flex items-center justify-end gap-2 pt-4 border-t border-zinc-800">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleEdit(product)}
                      className="text-zinc-400 hover:text-white hover:bg-zinc-800 h-8 w-8"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDelete(product.id)}
                      className="text-zinc-400 hover:text-red-400 hover:bg-red-400/10 h-8 w-8"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ProductForm
        open={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }}
        product={editingProduct}
        onSave={handleSave}
        loading={isSaving}
      />
    </div>
  );
}
