'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Package, Plus, Minus } from 'lucide-react';

const ProductCard = ({ product, quantity, onAdd, onRemove }: { product: any, quantity: number, onAdd: (product: any) => void, onRemove: (product: any) => void }) => {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <div className="w-full h-48 bg-zinc-800 flex items-center justify-center relative">
        {product.image_url ? (
          <Image src={product.image_url} alt={product.name} layout="fill" objectFit="cover" data-ai-hint={product.name} />
        ) : (
          <Package className="w-16 h-16 text-zinc-600" />
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-white truncate">{product.name}</h3>
        <p className="text-zinc-400 text-sm mt-1 h-10 line-clamp-2">{product.description || ''}</p>
        <p className="text-primary font-bold mt-2 text-xl">
          R$ {product.price.toFixed(2)}
        </p>
        <div className="flex-grow" />
        <div className="mt-4">
          {quantity === 0 ? (
            <Button
              onClick={() => onAdd(product)}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Adicionar
            </Button>
          ) : (
            <div className="flex items-center justify-center gap-4">
               <Button size="icon" variant="outline" onClick={() => onRemove(product)} className="border-zinc-700 hover:bg-primary/10 hover:text-primary">
                <Minus className="w-4 h-4" />
              </Button>
              <span className="font-bold text-lg tabular-nums text-white">{quantity}</span>
              <Button size="icon" variant="outline" onClick={() => onAdd(product)} className="border-zinc-700 hover:bg-primary/10 hover:text-primary">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;