'use client';

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import PageHeader from "@/components/common/PageHeader";
import LoadingSpinner from "@/components/ui/loading-spinner";
import PaymentMethodSelector from "@/components/payment/PaymentMethodSelector";
import PixPayment from "@/components/payment/PixPayment";
import CardPayment from "@/components/payment/CardPayment";
import BookingSummary from "@/components/booking/BookingSummary";
import { services } from "@/lib/mock-data";


function PaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const [appointment, setAppointment] = useState<any>(null);
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<null | 'pix' | 'card'>(null);
  const [paymentStatus, setPaymentStatus] = useState<null | 'processing' | 'success' | 'failed'>(null);
  const [payment, setPayment] = useState<any>(null);

  const appointmentId = searchParams.get("appointmentId");

  useEffect(() => {
    if (appointmentId) {
      loadAppointment(appointmentId);
    } else {
      router.push("/booking");
    }
  }, [appointmentId, router]);

  const loadAppointment = async (id: string) => {
    try {
      // Simulate fetching appointment data
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockAppointment = {
        id: id,
        client_id: '123',
        client_name: 'John Doe',
        client_phone: '(11) 99999-9999',
        client_code: 'CLI-ABC123',
        service_id: 1,
        service_name: 'Corte de Cabelo',
        date: new Date().toISOString().split('T')[0],
        time: '10:00',
        status: 'awaiting_payment',
        total: 50.00
      };
      
      setAppointment(mockAppointment);
      
      const serviceData = services.find(s => s.id === mockAppointment.service_id);
      setService(serviceData);

    } catch (error) {
      toast({title: "Erro", description: "Erro ao carregar agendamento", variant: 'destructive'});
    } finally {
      setLoading(false);
    }
  };

  const generatePixCode = () => {
    // Simulate PIX code generation
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "00020126580014br.gov.bcb.pix0136";
    for (let i = 0; i < 36; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    code += "5204000053039865802BR5925BARBERSHOP6009SAO PAULO";
    return code;
  };

  const handleSelectMethod = async (method: 'pix' | 'card') => {
    setPaymentMethod(method);
    
    if (method === "pix") {
      setProcessing(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        const pixCode = generatePixCode();
        const newPayment = {
          id: `pay_${Date.now()}`,
          appointment_id: appointment.id,
          client_id: appointment.client_id,
          method: "pix",
          status: "pending",
          amount: appointment.total,
          pix_code: pixCode,
          pix_qr_code: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(pixCode)}`
        };
        setPayment(newPayment);
        
        setTimeout(() => simulatePaymentConfirmation(newPayment.id), 8000);
      } catch (error) {
        toast({title: "Erro", description: "Erro ao gerar PIX", variant: 'destructive'});
      } finally {
        setProcessing(false);
      }
    }
  };

  const handleCardSubmit = async (cardData: any) => {
    setProcessing(true);
    setPaymentStatus("processing");
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const newPayment = {
        id: `pay_${Date.now()}`,
        appointment_id: appointment.id,
        client_id: appointment.client_id,
        method: "card",
        status: "processing",
        amount: appointment.total,
        transaction_id: `TXN${Date.now()}`
      };
      setPayment(newPayment);
      
      setTimeout(() => simulatePaymentConfirmation(newPayment.id), 3000);
    } catch (error) {
      toast({title: "Erro", description: "Erro ao processar pagamento", variant: 'destructive'});
      setPaymentStatus("failed");
    }
  };

  const simulatePaymentConfirmation = async (paymentId: string) => {
    try {
      console.log("Simulating payment confirmation for payment:", paymentId);
      console.log("Updating appointment status to 'confirmed'");
      console.log("Simulating WhatsApp notifications...");
      
      setPaymentStatus("success");
      toast({title: "Pagamento Confirmado!", description: "Seu agendamento foi confirmado."});
    } catch (error) {
      setPaymentStatus("failed");
      toast({title: "Erro", description: "Erro ao confirmar pagamento", variant: 'destructive'});
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Payment result screens
  if (paymentStatus === "success") {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
        </motion.div>
        <h1 className="text-2xl font-bold text-white mb-2">Pagamento Confirmado!</h1>
        <p className="text-zinc-400 mb-8">
          Seu agendamento foi confirmado com sucesso. Você receberá uma confirmação por WhatsApp.
        </p>
        
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-8 text-left">
          <h3 className="font-semibold text-white mb-4">Detalhes do Agendamento</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-400">Data:</span>
              <span className="text-white">{appointment?.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Horário:</span>
              <span className="text-white">{appointment?.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Serviço:</span>
              <span className="text-white">{appointment?.service_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Valor:</span>
              <span className="text-amber-500 font-semibold">R$ {appointment?.total?.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <Button
          onClick={() => router.push("/my-appointments")}
          className="bg-amber-500 hover:bg-amber-600 text-black w-full"
        >
          Ver Meus Agendamentos
        </Button>
      </div>
    );
  }

  if (paymentStatus === "processing") {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="w-24 h-24 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-6">
          <Clock className="w-12 h-12 text-blue-500 animate-pulse" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Processando Pagamento...</h1>
        <p className="text-zinc-400">
          Aguarde enquanto confirmamos seu pagamento.
        </p>
        <LoadingSpinner className="mt-8" />
      </div>
    );
  }

  if (paymentStatus === "failed") {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className="w-24 h-24 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-12 h-12 text-red-500" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Pagamento Falhou</h1>
        <p className="text-zinc-400 mb-8">
          Houve um problema ao processar seu pagamento. Por favor, tente novamente.
        </p>
        <Button
          onClick={() => {
            setPaymentStatus(null);
            setPaymentMethod(null);
          }}
          className="bg-amber-500 hover:bg-amber-600 text-black"
        >
          Tentar Novamente
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader 
        title="Pagamento" 
        subtitle="Escolha a forma de pagamento"
      >
        <Button
          variant="outline"
          onClick={() => router.push("/booking")}
          className="border-zinc-700"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>
      </PageHeader>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {!paymentMethod ? (
            <div>
              <h2 className="text-xl font-semibold text-white mb-4">Forma de Pagamento</h2>
              <PaymentMethodSelector
                selected={paymentMethod}
                onSelect={handleSelectMethod}
              />
            </div>
          ) : paymentMethod === "pix" ? (
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-6 text-center">Pagamento via PIX</h2>
              {processing || !payment ? (
                <div className="py-12 flex justify-center"><LoadingSpinner size="lg" /></div>
              ) : (
                <PixPayment
                  pixCode={payment?.pix_code}
                  qrCodeUrl={payment?.pix_qr_code}
                  amount={appointment?.total}
                />
              )}
            </div>
          ) : (
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-6 text-center">Pagamento com Cartão</h2>
              <CardPayment
                amount={appointment?.total}
                onSubmit={handleCardSubmit}
                loading={processing}
              />
            </div>
          )}

          {paymentMethod && (
            <Button
              variant="ghost"
              onClick={() => setPaymentMethod(null)}
              className="mt-4 text-zinc-400"
              disabled={processing}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Escolher outra forma de pagamento
            </Button>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <BookingSummary
              service={service}
              combo={appointment?.combo ?? null}
              date={appointment?.date ? new Date(appointment.date) : null}
              time={appointment?.time}
              total={appointment?.total || 0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}


export default function Payment() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>}>
      <PaymentPage />
    </Suspense>
  )
}
