'use client';

import { useState, useEffect } from "react";
import { products as mockProducts } from "@/lib/mock-data";
import { ShoppingCart, Search, Filter, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import EmptyState from "@/components/common/EmptyState";
import LoadingSpinner from "@/components/ui/loading-spinner";
import ProductCard from "@/components/products/ProductCard";
import CartDrawer from "@/components/products/CartDrawer";
import { useToast } from "@/hooks/use-toast";

export default function ProductsPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Load cart from localStorage
  useEffect(() => {
    setIsLoading(true);
    const savedCart = localStorage.getItem("barbershop_cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    // Simulate loading products
    setTimeout(() => {
      setProducts(mockProducts);
      setIsLoading(false);
    }, 500);
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("barbershop_cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = products.filter(product => {
    if (!product.name) return false;
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const getCartQuantity = (productId: number) => {
    const item = cart.find(i => i.product.id === productId);
    return item?.quantity || 0;
  };

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => 
          i.product.id === product.id 
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast({
        title: "Adicionado ao carrinho!",
        description: `${product.name} foi adicionado.`,
    });
  };

  const removeFromCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing && existing.quantity > 1) {
        return prev.map(i => 
          i.product.id === product.id 
            ? { ...i, quantity: i.quantity - 1 }
            : i
        );
      }
      return prev.filter(i => i.product.id !== product.id);
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (isNaN(quantity) || quantity <= 0) {
      removeItem(productId);
    } else {
      setCart(prev => prev.map(i => 
        i.product.id === productId 
          ? { ...i, quantity }
          : i
      ));
    }
  };

  const removeItem = (productId: number) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categories = [
    { value: "all", label: "Todas" },
    { value: "pomada", label: "Pomadas" },
    { value: "barba", label: "Barba" },
    { value: "acessorio", label: "Acessórios" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
        <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Produtos</h1>
            <p className="text-zinc-400 mt-1">Os melhores produtos para seu cuidado</p>
        </div>
        <Button
          onClick={() => setCartOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground relative shrink-0 font-bold"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          Carrinho
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-white text-black text-xs font-bold rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Button>
      </div>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar produtos..."
            className="bg-zinc-900 border-zinc-800 pl-10"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-48 bg-zinc-900 border-zinc-800">
            <Filter className="w-4 h-4 mr-2 text-zinc-500" />
            <SelectValue placeholder="Categoria"/>
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-zinc-800">
            {categories.map(cat => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="py-24 flex justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-12">
            <EmptyState
            icon={Package}
            title="Nenhum produto encontrado"
            description={search ? "Tente buscar por outro termo" : "Em breve teremos novos produtos"}
            />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={getCartQuantity(product.id)}
              onAdd={addToCart}
              onRemove={removeFromCart}
            />
          ))}
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
      />
    </div>
  );
}
