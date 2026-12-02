'use client';

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, ShoppingBag, ArrowRight, Package, Truck, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import LoadingSpinner from "@/components/ui/loading-spinner";

export default function OrderSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [orderId, setOrderId] = useState("");

  const total = searchParams.get("total") || "0.00";
  const shipping = searchParams.get("shipping") || "pickup";

  useEffect(() => {
    // Simula processamento final e gera um ID de pedido
    const timer = setTimeout(() => {
      setOrderId(`ORD-${Math.floor(Math.random() * 1000000)}`);
      setLoading(false);
      // Limpa o carrinho após a compra bem-sucedida
      localStorage.removeItem("barbershop_cart");
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <LoadingSpinner size="lg" className="mb-4" />
        <h2 className="text-xl font-bold text-white">Finalizando seu pedido...</h2>
        <p className="text-zinc-500 mt-2">Aguarde um instante enquanto processamos tudo.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-8 border border-green-500/20">
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </div>

        <h1 className="text-3xl font-black text-white mb-2">Pedido Realizado!</h1>
        <p className="text-zinc-400 mb-8">
          Obrigado pela sua compra. Seu pedido foi recebido e já está sendo preparado.
        </p>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden mb-10">
          <div className="p-6 bg-zinc-900/30 border-b border-zinc-800 flex items-center justify-between">
            <div className="text-left">
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest">Número do Pedido</p>
              <p className="text-white font-mono font-bold text-lg">{orderId}</p>
            </div>
            <div className="text-right">
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest">Total Pago</p>
              <p className="text-primary font-black text-lg">R$ {total}</p>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div className="flex items-start gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center flex-shrink-0">
                <Package className="w-6 h-6 text-zinc-400" />
              </div>
              <div>
                <p className="text-white font-bold">Status do Pedido</p>
                <p className="text-zinc-500 text-sm">Em preparação para {shipping === 'delivery' ? 'entrega' : 'retirada'}.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center flex-shrink-0">
                {shipping === 'delivery' ? (
                  <Truck className="w-6 h-6 text-zinc-400" />
                ) : (
                  <Store className="w-6 h-6 text-zinc-400" />
                )}
              </div>
              <div>
                <p className="text-white font-bold">Forma de Envio</p>
                <p className="text-zinc-500 text-sm">
                  {shipping === 'delivery' ? 'Entrega em domicílio (30-60 min)' : 'Retirada na BarberShop (Imediato)'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={() => router.push("/clientes/dashboard")}
            variant="outline"
            className="flex-1 border-zinc-800 h-14 font-bold text-zinc-400 hover:text-white"
          >
            Ir para o Início
          </Button>
          <Button
            onClick={() => router.push("/clientes/products")}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground h-14 font-black text-lg shadow-lg shadow-primary/20"
          >
            Continuar Comprando
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
        
        <p className="text-zinc-600 text-xs mt-10">
          Você receberá as atualizações do seu pedido via WhatsApp.
        </p>
      </motion.div>
    </div>
  );
}
