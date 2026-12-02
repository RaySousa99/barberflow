'use client';

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Copy } from "lucide-react";
import Image from 'next/image';

interface PixPaymentProps {
  pixCode: string;
  qrCodeUrl: string;
  amount: number;
}

const PixPayment = ({ pixCode, qrCodeUrl, amount }: PixPaymentProps) => {
  const { toast } = useToast();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pixCode);
    toast({ title: "Código PIX copiado!", description: "Use o código para pagar no seu app do banco." });
  };

  return (
    <div className="flex flex-col items-center gap-6">
        <p className="text-zinc-400 text-center">Aponte a câmera do seu celular para o QR Code ou copie o código para pagar.</p>
        <div className="p-2 bg-white rounded-lg">
            <Image 
                src={qrCodeUrl}
                alt="PIX QR Code"
                width={200}
                height={200}
                data-ai-hint="QR code"
            />
        </div>
        <div className="w-full">
            <div className="relative">
                <input 
                    type="text" 
                    readOnly 
                    value={pixCode}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-md p-3 pr-12 text-sm text-zinc-300 truncate"
                />
                <Button 
                    size="icon" 
                    variant="ghost" 
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={copyToClipboard}
                >
                    <Copy className="w-4 h-4" />
                </Button>
            </div>
        </div>
        <Button onClick={copyToClipboard} className="w-full bg-amber-500 hover:bg-amber-600 text-black">
            Copiar Código PIX
        </Button>
        <div className="text-center text-zinc-400">
            <p>Aguardando pagamento...</p>
            <p className="text-xs mt-1">Você tem 10 minutos para realizar o pagamento.</p>
        </div>
    </div>
  );
};

export default PixPayment;
