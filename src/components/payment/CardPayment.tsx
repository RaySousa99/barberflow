'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, User, Calendar, Lock } from 'lucide-react';
import LoadingSpinner from '@/components/ui/loading-spinner';

interface CardPaymentProps {
  amount: number;
  onSubmit: (cardData: any) => void;
  loading: boolean;
}

const CardPayment = ({ amount, onSubmit, loading }: CardPaymentProps) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation could be added here
    onSubmit({ cardNumber, cardName, expiry, cvv });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="cardNumber" className="text-zinc-300">Número do Cartão</Label>
        <div className="relative mt-1">
          <Input 
            id="cardNumber" 
            placeholder="0000 0000 0000 0000" 
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="pl-10 bg-zinc-900 border-zinc-800"
            required
          />
          <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        </div>
      </div>
      <div>
        <Label htmlFor="cardName" className="text-zinc-300">Nome no Cartão</Label>
         <div className="relative mt-1">
          <Input 
            id="cardName" 
            placeholder="Seu nome completo" 
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            className="pl-10 bg-zinc-900 border-zinc-800"
            required
          />
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="expiry" className="text-zinc-300">Validade</Label>
          <div className="relative mt-1">
            <Input 
              id="expiry" 
              placeholder="MM/AA" 
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="pl-10 bg-zinc-900 border-zinc-800"
              required
            />
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          </div>
        </div>
        <div>
          <Label htmlFor="cvv" className="text-zinc-300">CVV</Label>
           <div className="relative mt-1">
            <Input 
              id="cvv" 
              placeholder="123" 
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              className="pl-10 bg-zinc-900 border-zinc-800"
              required
            />
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          </div>
        </div>
      </div>
      <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold py-6" disabled={loading}>
        {loading ? <LoadingSpinner size="sm" /> : `Pagar R$ ${amount.toFixed(2)}`}
      </Button>
    </form>
  );
};

export default CardPayment;
