'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { format, isSameDay, parse } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '@/components/common/PageHeader';
import LoadingSpinner from '@/components/ui/loading-spinner';
import ServiceCard from '@/components/booking/ServiceCard';
import DatePicker from '@/components/booking/DatePicker';
import TimeSlot from '@/components/booking/TimeSlot';
import BookingSummary from '@/components/booking/BookingSummary';
import { services, mockAppointments } from '@/lib/mock-data';

// Mock data
const mockUser = {
  id: '123',
  full_name: 'John Doe',
  phone: '(11) 99999-9999',
  client_code: 'CLI-ABC123',
};

export default function BookingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState(mockUser);
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingServices, setLoadingServices] = useState(true);
  const [availableDays, setAvailableDays] = useState<any[]>([]);

  useEffect(() => {
    // Carregar disponibilidades do localStorage (simulando API)
    const saved = localStorage.getItem('barber_availabilities');
    if (saved) {
      setAvailableDays(JSON.parse(saved));
    }
    
    setTimeout(() => {
        setLoadingServices(false);
    }, 500);
  }, []);

  const generateTimeSlots = () => {
    if (!selectedDate) return [];
    
    const dayConfig = availableDays.find(d => 
      isSameDay(parseISO(d.date), selectedDate)
    );
    
    if (!dayConfig) return [];
    
    const slots: { time: string, available: boolean }[] = [];
    const interval = dayConfig.interval_minutes || 30;
    
    const startTime = parse(dayConfig.start_time, 'HH:mm', selectedDate);
    const endTime = parse(dayConfig.end_time, 'HH:mm', selectedDate);
    const lunchStart = parse(dayConfig.lunch_start, 'HH:mm', selectedDate);
    const lunchEnd = parse(dayConfig.lunch_end, 'HH:mm', selectedDate);
    
    let current = startTime;
    
    while (current < endTime) {
      const timeStr = format(current, 'HH:mm');
      
      // Verificar se o horário está dentro do almoço
      const isLunchTime = current >= lunchStart && current < lunchEnd;
      
      // Verificar se já existe agendamento
      const isBooked = mockAppointments.some(a => 
        a.date === format(selectedDate, "yyyy-MM-dd") && a.time === timeStr
      );

      if (!isLunchTime) {
        slots.push({ 
          time: timeStr, 
          available: !isBooked 
        });
      }
      
      current = new Date(current.getTime() + interval * 60000);
    }
    
    return slots;
  };

  // Helper function to safely parse ISO dates
  const parseISO = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  const timeSlots = generateTimeSlots();
  const total = selectedService?.price || 0;

  const handleNext = () => {
    if (step === 1 && !selectedService) {
      toast({ title: "Ops!", description: "Selecione um serviço para continuar.", variant: "destructive" });
      return;
    }
    if (step === 2 && !selectedDate) {
      toast({ title: "Ops!", description: "Selecione uma data disponível.", variant: "destructive" });
      return;
    }
    if (step === 3 && !selectedTime) {
      toast({ title: "Ops!", description: "Selecione um horário.", variant: "destructive" });
      return;
    }
    
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleConfirm();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const appointmentId = Date.now();
      toast({ title: "Quase lá!", description: "Agendamento criado. Vamos para o pagamento." });
      router.push(`/clientes/payment?appointmentId=${appointmentId}`);
    } catch (error) {
      toast({ title: "Erro", description: "Não foi possível criar o agendamento.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { num: 1, label: 'Serviço' },
    { num: 2, label: 'Data' },
    { num: 3, label: 'Horário' },
    { num: 4, label: 'Confirmar' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader 
        title="Agendar Horário" 
        subtitle="Escolha o serviço, data e horário desejado"
      />

      <div className="flex items-center justify-between mb-10 px-4">
        {steps.map((s, index) => (
          <div key={s.num} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                step >= s.num 
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                  : 'bg-zinc-800 text-zinc-500'
              }`}>
                {step > s.num ? <Check className="w-5 h-5" strokeWidth={3} /> : s.num}
              </div>
              <span className={`text-[10px] sm:text-xs mt-2 font-medium uppercase tracking-wider ${step >= s.num ? 'text-white' : 'text-zinc-500'}`}>
                {s.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`h-[2px] flex-1 mx-2 sm:mx-4 ${
                step > s.num ? 'bg-primary' : 'bg-zinc-800'
              }`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="grid gap-3">
                  {services.map((service:any) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      selected={selectedService?.id === service.id}
                      onSelect={setSelectedService}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <DatePicker
                  selectedDate={selectedDate}
                  onSelectDate={(date: Date) => {
                    setSelectedDate(date);
                    setSelectedTime(null);
                  }}
                  availableDates={availableDays.map(d => d.date)}
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {timeSlots.length === 0 ? (
                  <div className="text-center py-20 bg-zinc-900/30 border border-dashed border-zinc-800 rounded-2xl">
                    <p className="text-zinc-500">Nenhum horário disponível para esta data</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {timeSlots.map(slot => (
                      <TimeSlot
                        key={slot.time}
                        time={slot.time}
                        available={slot.available}
                        selected={selectedTime === slot.time}
                        onSelect={setSelectedTime}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 space-y-6">
                  <div className="pb-6 border-b border-zinc-800">
                    <h3 className="text-zinc-400 text-sm font-medium uppercase tracking-widest mb-4">Dados do Cliente</h3>
                    <div className="grid gap-2">
                      <p className="text-white font-bold text-lg">{user?.full_name}</p>
                      <p className="text-zinc-400">{user?.phone}</p>
                      <div className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-mono font-bold mt-2 w-fit">
                        {user?.client_code}
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Ao confirmar, seu horário será pré-agendado. Para garantir a vaga, você precisará realizar o pagamento na próxima tela.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-10">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1}
              className="text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <Button
              onClick={handleNext}
              disabled={loading}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold min-w-[160px]"
            >
              {loading ? (
                <LoadingSpinner size="sm" className="text-current" />
              ) : step === 4 ? (
                "Confirmar e Pagar"
              ) : (
                "Próximo Passo"
              )}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <BookingSummary
              service={selectedService}
              combo={null}
              date={selectedDate}
              time={selectedTime}
              total={total}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
