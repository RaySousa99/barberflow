'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Scissors, Phone, Check, Copy, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import LoadingSpinner from "@/components/ui/loading-spinner";

function generateClientCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "CLI";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export default function CompleteRegistrationPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  const [saving, setSaving] = useState(false);
  const [clientCode, setClientCode] = useState("");
  const [step, setStep] = useState(1);

  useEffect(() => {
    setClientCode(generateClientCode());
  }, []);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!fullName || !email || !phone || !password) {
      toast({ title: "Erro", description: "Todos os campos com * são obrigatórios.", variant: "destructive" });
      return;
    }

    if (!termsAccepted) {
      toast({ title: "Termos Necessários", description: "Você precisa aceitar os Termos de Uso.", variant: "destructive" });
      return;
    }

    setSaving(true);
    // Simula salvamento local
    setTimeout(() => {
      const userData = { fullName, email, phone, clientCode, role: 'client' };
      localStorage.setItem('barber_user_data', JSON.stringify(userData));
      setStep(2);
      setSaving(false);
    }, 1000);
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(clientCode);
    toast({ title: "Copiado!", description: "Código copiado com sucesso." });
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4 shadow-lg shadow-primary/20">
            <Scissors className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-white">
            {step === 1 ? "Complete seu Cadastro" : "Cadastro Concluído!"}
          </h1>
          <p className="text-zinc-400 mt-2">
            {step === 1 
              ? "Estamos quase lá! Precisamos de mais alguns detalhes." 
              : "Sua conta foi criada com sucesso!"}
          </p>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="fullName" className="text-zinc-300">Nome Completo *</Label>
                <div className="relative mt-1">
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="bg-zinc-900 border-zinc-800 pl-10"
                    required
                  />
                   <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-zinc-300">Email *</Label>
                <div className="relative mt-1">
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="bg-zinc-900 border-zinc-800 pl-10"
                    required
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                </div>
              </div>

              <div>
                <Label htmlFor="phone" className="text-zinc-300">Telefone / WhatsApp *</Label>
                <div className="relative mt-1">
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    placeholder="(11) 99999-9999"
                    className="bg-zinc-900 border-zinc-800 pl-10"
                    maxLength={15}
                    required
                  />
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="text-zinc-300">Criar uma Senha *</Label>
                <div className="relative mt-1">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="bg-zinc-900 border-zinc-800 pl-10 pr-12 h-12"
                    required
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors p-1"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-start space-x-2 pt-2">
                <Checkbox 
                  id="terms" 
                  checked={termsAccepted}
                  onCheckedChange={(checked) => setTermsAccepted(checked === true)}
                  className="mt-0.5 border-zinc-700 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <Label 
                  htmlFor="terms" 
                  className="text-xs text-zinc-400 font-normal leading-relaxed cursor-pointer"
                >
                  Li e concordo com os{" "}
                  <Link href="/terms" className="text-primary hover:underline">Termos de Uso</Link>{" "}
                  e a{" "}
                  <Link href="/privacy" className="text-primary hover:underline">Política de Privacidade</Link>.
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 mt-4"
                disabled={saving}
              >
                {saving ? <LoadingSpinner size="sm" className="text-current" /> : "Concluir Cadastro"}
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
                <Check className="w-10 h-10 text-green-500" />
              </div>

              <div>
                <p className="text-zinc-400 mb-2">Seu código de cliente é:</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl font-bold text-primary font-mono tracking-wider">
                    {clientCode}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copyCode}
                    className="text-zinc-400 hover:text-white"
                  >
                    <Copy className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <p className="text-zinc-500 text-sm">
                Guarde este código! Ele será necessário para identificar seus agendamentos na barbearia.
              </p>

              <Button
                onClick={() => router.push("/login")}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6"
              >
                Ir para o Login
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
