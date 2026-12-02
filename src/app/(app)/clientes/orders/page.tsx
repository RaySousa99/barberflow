'use client';

import { useState, useEffect } from "react";
import { ShoppingBag, Package, Truck, Store, Calendar, ChevronRight, CheckCircle2, Clock } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { mockOrders } from "@/lib/mock-data";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ClientOrdersPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    // Simula o carregamento de dados
    setTimeout(() => {
      setOrders(mockOrders);
      setIsLoading(false);
    }, 600);
  }, []);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'delivered':
        return { label: "Entregue", icon: CheckCircle2, class: "bg-green-500/10 text-green-500 border-green-500/20" };
      case 'processing':
        return { label: "Em Preparação", icon: Clock, class: "bg-primary/10 text-primary border-primary/20" };
      case 'shipped':
        return { label: "A Caminho", icon: Truck, class: "bg-blue-500/10 text-blue-400 border-blue-500/20" };
      default:
        return { label: status, icon: Package, class: "bg-zinc-800 text-zinc-400 border-zinc-700" };
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <PageHeader 
        title="Minhas Compras" 
        subtitle="Acompanhe o histórico e status de seus pedidos de produtos."
      />

      {isLoading ? (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : orders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Nenhuma compra encontrada"
          description="Seus pedidos de produtos aparecerão aqui assim que você realizar uma compra."
          action={
            <Link href="/clientes/products">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                Ver Produtos
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const status = getStatusConfig(order.status);
            const StatusIcon = status.icon;

            return (
              <div 
                key={order.id}
                className="bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden hover:border-primary/30 transition-all group"
              >
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Pedido</span>
                        <span className="text-white font-mono font-bold">{order.id}</span>
                      </div>
                      <div className="flex items-center gap-2 text-zinc-400 text-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {format(parseISO(order.date), "dd 'de' MMMM', às' HH:mm", { locale: ptBR })}
                      </div>
                    </div>
                    
                    <Badge className={cn("px-3 py-1 font-bold text-[10px] uppercase tracking-wider", status.class)}>
                      <StatusIcon className="w-3 h-3 mr-1.5" />
                      {status.label}
                    </Badge>
                  </div>

                  <div className="space-y-3 mb-6">
                    {order.items.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                            {item.quantity}x
                          </div>
                          <span className="text-zinc-300">{item.name}</span>
                        </div>
                        <span className="text-zinc-500">R$ {(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                            {order.shipping === 'delivery' ? (
                                <><Truck className="w-3.5 h-3.5" /> Entrega em domicílio</>
                            ) : (
                                <><Store className="w-3.5 h-3.5" /> Retirada na loja</>
                            )}
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <span className="text-zinc-400 text-sm">Total Pago:</span>
                        <span className="text-xl font-black text-primary">R$ {order.total.toFixed(2)}</span>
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
