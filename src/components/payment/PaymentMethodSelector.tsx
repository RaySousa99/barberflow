'use client';

import { Button } from "@/components/ui/button";
import { CreditCard, QrCode } from "lucide-react";

interface PaymentMethodSelectorProps {
  selected: string | null;
  onSelect: (method: 'pix' | 'card') => void;
}

const PaymentMethodSelector = ({ onSelect }: PaymentMethodSelectorProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Button
        variant="outline"
        className="h-24 text-lg flex-col gap-2 border-zinc-700 hover:bg-zinc-800 hover:text-white"
        onClick={() => onSelect('pix')}
      >
        <QrCode className="w-8 h-8" />
        <span>PIX</span>
      </Button>
      <Button
        variant="outline"
        className="h-24 text-lg flex-col gap-2 border-zinc-700 hover:bg-zinc-800 hover:text-white"
        onClick={() => onSelect('card')}
      >
        <CreditCard className="w-8 h-8" />
        <span>Cartão de Crédito</span>
      </Button>
    </div>
  );
};

export default PaymentMethodSelector;
