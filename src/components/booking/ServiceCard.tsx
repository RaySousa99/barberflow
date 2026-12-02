import { Clock, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Service {
  id: number;
  name: string;
  price: number;
  duration_minutes: number;
  description: string;
}

interface ServiceCardProps {
  service: Service;
  selected: boolean;
  onSelect: (service: Service) => void;
  disabled?: boolean;
}

export default function ServiceCard({ 
  service, 
  selected, 
  onSelect, 
  disabled 
}: ServiceCardProps) {
  return (
    <button
      onClick={() => !disabled && onSelect(service)}
      disabled={disabled}
      className={cn(
        "w-full text-left p-4 rounded-xl border transition-all duration-200",
        selected 
          ? "bg-primary/10 border-primary ring-1 ring-primary/50" 
          : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-white">{service.name}</h3>
          {service.description && (
            <p className="text-zinc-400 text-sm mt-1 line-clamp-2">{service.description}</p>
          )}
          <div className="flex items-center gap-4 mt-3">
            <span className="text-primary font-bold text-lg">
              R$ {service.price?.toFixed(2)}
            </span>
            <span className="flex items-center gap-1 text-zinc-500 text-sm">
              <Clock className="w-4 h-4" />
              {service.duration_minutes} min
            </span>
          </div>
        </div>
        {selected && (
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 ml-3">
            <Check className="w-4 h-4 text-primary-foreground" />
          </div>
        )}
      </div>
    </button>
  );
}