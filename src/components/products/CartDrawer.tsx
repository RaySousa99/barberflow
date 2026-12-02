'use client';

import Image from 'next/image';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { ShoppingBag, Trash2 } from "lucide-react";
import EmptyState from '@/components/common/EmptyState';
import { useRouter } from 'next/navigation';

const CartDrawer = ({ open, onClose, items, onUpdateQuantity, onRemove }: { open: boolean, onClose: () => void, items: any[], onUpdateQuantity: (id: number, q: number) => void, onRemove: (id: number) => void }) => {
    const router = useRouter();
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    
    const handleCheckout = () => {
        onClose();
        router.push('/clientes/checkout');
    }

    return (
        <Sheet open={open} onOpenChange={onClose}>
            <SheetContent className="bg-zinc-950 border-l-zinc-800 text-white w-full sm:max-w-md flex flex-col p-0">
                <SheetHeader className="p-6 pb-4 border-b border-zinc-800">
                    <SheetTitle className="text-white text-xl">Seu Carrinho</SheetTitle>
                </SheetHeader>
                {items.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center p-6">
                        <EmptyState 
                            icon={ShoppingBag}
                            title="Seu carrinho está vazio"
                            description="Adicione produtos para vê-los aqui."
                        />
                    </div>
                ) : (
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        {items.map(item => (
                            <div key={item.product.id} className="flex items-center gap-4 p-4 bg-zinc-900/40 rounded-xl border border-zinc-800/50">
                                <div className="w-16 h-16 bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0 relative">
                                    {item.product.image_url ? (
                                        <Image src={item.product.image_url} alt={item.product.name} layout="fill" objectFit="cover" data-ai-hint={item.product.name} />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <ShoppingBag className="w-6 h-6 text-zinc-600" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-white text-sm truncate">{item.product.name}</h3>
                                    <p className="text-primary font-semibold text-xs mt-0.5">
                                        R$ {item.product.price.toFixed(2)}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Input 
                                            type="number"
                                            min="1"
                                            value={item.quantity}
                                            onChange={(e) => onUpdateQuantity(item.product.id, parseInt(e.target.value, 10))}
                                            className="w-16 h-8 text-center bg-zinc-900 border-zinc-700 text-xs"
                                        />
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => onRemove(item.product.id)}
                                    className="text-zinc-500 hover:text-red-400 hover:bg-red-400/10"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
                {items.length > 0 && (
                    <SheetFooter className="p-6 border-t border-zinc-800 bg-zinc-950 mt-auto">
                        <div className="w-full space-y-4">
                            <div className="flex justify-between items-center text-lg">
                                <span className="text-zinc-400">Total</span>
                                <span className="font-bold text-primary">R$ {total.toFixed(2)}</span>
                            </div>
                            <Button onClick={handleCheckout} size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14">
                                Finalizar Compra
                            </Button>
                        </div>
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet>
    );
}

export default CartDrawer;
