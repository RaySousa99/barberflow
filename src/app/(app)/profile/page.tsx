'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Copy, Check, Calendar, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import PageHeader from "@/components/common/PageHeader";
import StatCard from "@/components/common/StatCard";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { mockAppointments } from "@/lib/mock-data";

// Mock data similar to other pages
const mockUser = {
  id: '123',
  full_name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '(11) 99999-9999',
  client_code: 'CLI-ABC123',
  role: 'client',
};

export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [phone, setPhone] = useState("");
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    // Simulate loading user data
    setLoading(true);
    setTimeout(() => {
      setUser(mockUser);
      setPhone(mockUser.phone || "");
      setAppointments(mockAppointments);
      
      if (!mockUser.client_code) {
        toast({
          title: "Cadastro Incompleto",
          description: "Complete seu cadastro primeiro",
          variant: "destructive",
        });
        router.push("/complete-registration");
      }
      setLoading(false);
    }, 1000);
  }, [router, toast]);

  const completedAppointments = appointments.filter(a => a.status === "completed").length;
  const totalSpent = appointments
    .filter(a => ["paid", "confirmed", "completed"].includes(a.status))
    .reduce((sum, a) => sum + (a.total || 0), 0);

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    let formatted = numbers;
    if (numbers.length > 10) {
        formatted = numbers.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
    } else if (numbers.length > 5) {
        formatted = numbers.replace(/(\d{2})(\d{4})/, "($1) $2-");
    } else if (numbers.length > 2) {
        formatted = numbers.replace(/(\d{2})/, "($1) ");
    }
    return formatted.slice(0, 15);
  };

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      console.log("Saving phone:", phone);
      toast({ title: "Sucesso!", description: "Dados atualizados!" });
      setSaving(false);
    }, 1500);
  };

  const copyCode = async () => {
    if (!user?.client_code) return;
    await navigator.clipboard.writeText(user.client_code);
    setCopied(true);
    toast({ title: "Copiado!", description: "O código foi copiado para a área de transferência." });
    setTimeout(() => setCopied(false), 3000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader 
        title="Minha Conta" 
        subtitle="Gerencie suas informações pessoais"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          title="Total de Cortes"
          value={completedAppointments.toString()}
          icon={Scissors}
        />
        <StatCard
          title="Agendamentos"
          value={appointments.length.toString()}
          icon={Calendar}
        />
        <StatCard
          title="Total Gasto"
          value={`R$ ${totalSpent.toFixed(2)}`}
          icon={User}
        />
      </div>

      {/* Client Code */}
      <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/20 rounded-xl p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-zinc-400 text-sm mb-1">Seu Código de Cliente</p>
            <p className="text-3xl font-bold text-amber-500 font-mono tracking-wider">
              {user?.client_code}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={copyCode}
            className="border-amber-500/30 text-amber-500 hover:bg-amber-500/10"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copiar Código
              </>
            )}
          </Button>
        </div>
        <p className="text-zinc-500 text-sm mt-3">
          Use este código para identificar seus agendamentos
        </p>
      </div>

      {/* Profile Form */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-6">Informações Pessoais</h2>
        
        <div className="space-y-5">
          <div>
            <Label htmlFor="fullName" className="text-zinc-300">Nome</Label>
            <div className="relative mt-1">
              <Input
                id="fullName"
                value={user?.full_name || ""}
                disabled
                className="bg-zinc-800 border-zinc-700 pl-10 text-zinc-400"
              />
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            </div>
          </div>

          <div>
            <Label htmlFor="email" className="text-zinc-300">Email</Label>
            <div className="relative mt-1">
              <Input
                id="email"
                value={user?.email || ""}
                disabled
                className="bg-zinc-800 border-zinc-700 pl-10 text-zinc-400"
              />
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            </div>
          </div>

          <div>
            <Label htmlFor="phone" className="text-zinc-300">Telefone / WhatsApp</Label>
            <div className="relative mt-1">
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                placeholder="(11) 99999-9999"
                className="bg-zinc-900 border-zinc-800 pl-10"
                maxLength={15}
              />
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            </div>
          </div>

          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-amber-500 hover:bg-amber-600 text-black"
          >
            {saving ? <LoadingSpinner size="sm" /> : "Salvar Alterações"}
          </Button>
        </div>
      </div>
    </div>
  );
}
