import { cn } from "@/lib/utils";
import { CheckCircle, Clock, XCircle, AlertCircle } from "lucide-react";

interface StatusBadgeProps {
  status: 'confirmed' | 'completed' | 'cancelled' | 'awaiting_payment' | string;
}

const statusConfig: Record<string, any> = {
  awaiting_payment: {
    label: "Aguardando Pagamento",
    icon: AlertCircle,
    className: "bg-primary/10 text-primary border-primary/20",
  },
  confirmed: {
    label: "Confirmado",
    icon: CheckCircle,
    className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  completed: {
    label: "Concluído",
    icon: CheckCircle,
    className: "bg-green-500/10 text-green-500 border-green-500/20",
  },
  cancelled: {
    label: "Cancelado",
    icon: XCircle,
    className: "bg-red-500/10 text-red-500 border-red-500/20",
  },
  paid: {
    label: "Pago",
    icon: CheckCircle,
    className: "bg-primary/20 text-primary border-primary/30",
  },
  pending: {
    label: "Pendente",
    icon: Clock,
    className: "bg-zinc-500/10 text-zinc-400 border-zinc-700",
  }
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = statusConfig[status] || { label: "Desconhecido", icon: Clock, className: "bg-zinc-500/10 text-zinc-400" };
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border",
        config.className
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>{config.label}</span>
    </div>
  );
};

export default StatusBadge;