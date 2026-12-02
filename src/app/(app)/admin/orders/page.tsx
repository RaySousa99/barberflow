'use client';

import { useState, useEffect } from "react";
import { 
  ShoppingBag, 
  Package, 
  Truck, 
  Store, 
  Calendar, 
  Search, 
  Clock, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  User,
  MoreVertical,
  Filter
} from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { mockOrders as initialOrders } from "@/lib/mock-data";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { toast } = useToast();

  useEffect(() => {
    setTimeout(() => {
      setOrders(initialOrders);
      setIsLoading(false);
    }, 600);
  }, []);

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    // Notificação de sucesso removida
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'delivered': return "Entregue";
      case 'processing': return "Em Preparação";
      case 'shipped': return "A Caminho";
      default: return status;
    }
  };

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

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      order.client_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <PageHeader 
        title="Gerenciar Pedidos" 
        subtitle="Acompanhe as vendas de produtos e organize as entregas."
      />

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Input
            placeholder="Buscar por ID do pedido ou nome do cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-zinc-900 border-zinc-800 pl-10 h-12"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-56 bg-zinc-900 border-zinc-800 h-12">
            <Filter className="w-4 h-4 mr-2 text-zinc-500" />
            <SelectValue placeholder="Filtrar por Status" />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-zinc-800">
            <SelectItem value="all">Todos os Status</SelectItem>
            <SelectItem value="processing">Em Preparação</SelectItem>
            <SelectItem value="shipped">A Caminho</SelectItem>
            <SelectItem value="delivered">Entregues</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-20 text-center">
          <ShoppingBag className="w-16 h-16 text-zinc-800 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-zinc-500">Nenhum pedido encontrado</h3>
          <p className="text-zinc-600 mt-2">Tente ajustar seus filtros ou busca.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => {
            const status = getStatusConfig(order.status);
            const StatusIcon = status.icon;

            return (
              <div 
                key={order.id}
                className="bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden hover:border-primary/20 transition-all group"
              >
                {/* Header do Pedido */}
                <div className="p-6 border-b border-zinc-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <ShoppingBag className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-mono font-bold text-lg">{order.id}</span>
                        <Badge className={cn("px-2.5 py-0.5 font-bold text-[10px] uppercase tracking-wider", status.class)}>
                          <StatusIcon className="w-3 h-3 mr-1.5" />
                          {status.label}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-zinc-500 text-sm">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {format(parseISO(order.date), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</span>
                        <span className="hidden sm:inline">•</span>
                        <span className="font-bold text-primary">R$ {order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Select 
                      value={order.status} 
                      onValueChange={(val) => handleStatusChange(order.id, val)}
                    >
                      <SelectTrigger className="bg-zinc-950 border-zinc-800 h-9 text-xs w-40">
                        <SelectValue placeholder="Mudar Status" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-800">
                        <SelectItem value="processing">Em Preparação</SelectItem>
                        <SelectItem value="shipped">A Caminho</SelectItem>
                        <SelectItem value="delivered">Entregue</SelectItem>
                      </SelectContent>
                    </Select>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800">
                        <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-800 cursor-pointer">Ver Comprovante</DropdownMenuItem>
                        <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-800 cursor-pointer">Imprimir Etiqueta</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-400 focus:bg-red-400/10 cursor-pointer">Cancelar Pedido</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Grid de Conteúdo */}
                <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-zinc-800">
                  <div className="p-6 col-span-1">
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Itens Comprados</h4>
                    <div className="space-y-4">
                      {order.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                              {item.quantity}x
                            </div>
                            <span className="text-zinc-200 font-medium">{item.name}</span>
                          </div>
                          <span className="text-zinc-500">R$ {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 col-span-1">
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Cliente</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                          <User className="w-4 h-4 text-zinc-500" />
                        </div>
                        <span className="text-white font-bold">{order.client_name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                          <Phone className="w-4 h-4 text-zinc-500" />
                        </div>
                        <span className="text-zinc-400 text-sm">{order.client_phone}</span>
                      </div>
                      <div className="pt-2">
                        <Button variant="outline" size="sm" className="w-full border-zinc-800 text-xs h-8 hover:bg-zinc-800">
                          Chamar no WhatsApp
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 col-span-1">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Entrega / Envio</h4>
                      <Badge variant="outline" className={cn(
                        "text-[10px] border-zinc-700",
                        order.shipping === 'delivery' ? "text-blue-400" : "text-amber-500"
                      )}>
                        {order.shipping === 'delivery' ? <Truck className="w-3 h-3 mr-1" /> : <Store className="w-3 h-3 mr-1" />}
                        {order.shipping === 'delivery' ? "Delivery" : "Retirada"}
                      </Badge>
                    </div>

                    {order.shipping === 'delivery' ? (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-4 h-4 text-zinc-500" />
                        </div>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          {order.address || "Endereço não informado"}
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
                          <Store className="w-4 h-4 text-zinc-500" />
                        </div>
                        <div>
                          <p className="text-zinc-200 text-sm font-medium">Retirada na Unidade</p>
                          <p className="text-zinc-500 text-xs mt-1">O cliente virá buscar o produto na barbearia.</p>
                        </div>
                      </div>
                    )}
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
