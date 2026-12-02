'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Copy, Check, Calendar, Scissors, Lock, Eye, EyeOff } from "lucide-react";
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
  
  // Password change state
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
  const [showPasswords, setShowPasswords] = useState(false);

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
    if (passwords.new && passwords.new !== passwords.confirm) {
        toast({ title: "Erro na Senha", description: "As senhas não coincidem.", variant: "destructive" });
        return;
    }

    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      console.log("Saving phone:", phone);
      if (passwords.new) {
        console.log("Password changed");
      }
      toast({ title: "Sucesso!", description: "Seus dados foram atualizados!" });
      setPasswords({ current: "", new: "", confirm: "" });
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
    <div className="max-w-4xl mx-auto pb-20">
      <PageHeader 
        title="Minha Conta" 
        subtitle="Gerencie suas informações pessoais e segurança."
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

      <div className="space-y-6">
        {/* Client Code */}
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
                <p className="text-zinc-400 text-sm mb-1">Seu Código de Cliente</p>
                <p className="text-3xl font-bold text-primary font-mono tracking-wider">
                {user?.client_code}
                </p>
            </div>
            <Button
                variant="outline"
                onClick={copyCode}
                className="border-primary/30 text-primary hover:bg-primary/10"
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
            Use este código para identificar seus agendamentos na barbearia.
            </p>
        </div>

        {/* Profile Form */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Informações Pessoais
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-zinc-300">Nome Completo</Label>
                    <div className="relative">
                        <Input
                            id="fullName"
                            value={user?.full_name || ""}
                            disabled
                            className="bg-zinc-800 border-zinc-700 pl-10 text-zinc-500 cursor-not-allowed"
                        />
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email" className="text-zinc-300">E-mail</Label>
                    <div className="relative">
                        <Input
                            id="email"
                            value={user?.email || ""}
                            disabled
                            className="bg-zinc-800 border-zinc-700 pl-10 text-zinc-500 cursor-not-allowed"
                        />
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="phone" className="text-zinc-300">Telefone / WhatsApp</Label>
                    <div className="relative">
                        <Input
                            id="phone"
                            value={phone}
                            onChange={(e) => setPhone(formatPhone(e.target.value))}
                            placeholder="(11) 99999-9999"
                            className="bg-zinc-900 border-zinc-800 pl-10 focus:ring-primary/20"
                            maxLength={15}
                        />
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    </div>
                    <p className="text-[10px] text-zinc-500 italic">Usado para enviar confirmações de agendamento.</p>
                </div>
            </div>
        </div>

        {/* Security Section */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Lock className="w-5 h-5 text-primary" />
                    Segurança & Senha
                </h2>
                <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-zinc-400"
                    onClick={() => setShowPasswords(!showPasswords)}
                >
                    {showPasswords ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                    {showPasswords ? "Esconder" : "Mostrar"}
                </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label className="text-zinc-300">Nova Senha</Label>
                    <Input
                        type={showPasswords ? "text" : "password"}
                        value={passwords.new}
                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                        placeholder="Mínimo 6 caracteres"
                        className="bg-zinc-900 border-zinc-800 focus:ring-primary/20"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-zinc-300">Confirmar Nova Senha</Label>
                    <Input
                        type={showPasswords ? "text" : "password"}
                        value={passwords.confirm}
                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                        placeholder="Repita a nova senha"
                        className="bg-zinc-900 border-zinc-800 focus:ring-primary/20"
                    />
                </div>
            </div>
            <p className="text-[10px] text-zinc-500 mt-4 italic">Deixe os campos de senha vazios caso não queira alterá-la.</p>
        </div>

        <Button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-14 text-lg rounded-xl shadow-lg shadow-primary/10"
        >
            {saving ? <LoadingSpinner size="sm" className="text-current" /> : "Salvar Alterações"}
        </Button>
      </div>
    </div>
  );
}
