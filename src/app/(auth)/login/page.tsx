'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Scissors, 
  Mail, 
  Lock, 
  ArrowRight, 
  Zap, 
  Sparkles, 
  Flame, 
  Star, 
  Gem, 
  Crown, 
  Wind, 
  Smile, 
  Award, 
  LucideIcon,
  ShieldCheck,
  BadgeCheck,
  Trophy,
  Coffee,
  Eye,
  EyeOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import LoadingSpinner from "@/components/ui/loading-spinner";

const DEMO_ADMIN = { email: 'admin@barberflow.demo', password: 'demo123' };

const iconMap: Record<string, LucideIcon> = {
  scissors: Scissors, zap: Zap, sparkles: Sparkles, flame: Flame,
  star: Star, gem: Gem, crown: Crown, wind: Wind,
  smile: Smile, award: Award, shield: ShieldCheck,
  badge: BadgeCheck, trophy: Trophy, coffee: Coffee
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState({
    name: 'BarberShop',
    icon: 'scissors',
    iconColor: '#000000',
    bgColor: '#f59e0b'
  });
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('barber_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      setSettings({
        name: parsed.barbershop_name || 'BarberShop',
        icon: parsed.barbershop_icon || 'scissors',
        iconColor: parsed.barbershop_icon_color || '#000000',
        bgColor: parsed.barbershop_bg_color || '#f59e0b'
      });
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulação de delay de rede
    await new Promise(resolve => setTimeout(resolve, 800));

    // Protótipo sem servidor: login de administrador da demonstração (público de propósito).
    // Na versão com Firebase, a autenticação passa a ser feita pelo Firebase Auth.
    const isAdmin = email.trim().toLowerCase() === DEMO_ADMIN.email && password === DEMO_ADMIN.password;
    
    // Para outros usuários, aceita qualquer senha para fins de prototipagem
    const isMockClient = email.length > 3 && password.length >= 6;

    if (isAdmin || isMockClient) {
      localStorage.setItem('barber_logged_in', 'true');
      localStorage.setItem('barber_user_role', isAdmin ? 'admin' : 'client');
      localStorage.setItem('barber_user_email', email);

      if (isAdmin) {
        router.push('/admin/dashboard');
      } else {
        router.push('/clientes/dashboard');
      }
    } else {
      toast({
        title: "Erro no Login",
        description: "Email ou senha inválidos. Tente novamente.",
        variant: "destructive"
      });
    }
    setIsLoading(false);
  };

  const IconComp = iconMap[settings.icon] || Scissors;

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
        <div className="relative z-10 p-12 flex flex-col justify-end">
          <h2 className="text-4xl font-bold text-white mb-4 font-headline">Bem-vindo de volta</h2>
          <p className="text-zinc-300 text-lg max-w-md">Entre na sua conta para agendar seu próximo corte.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-xl transition-all" style={{ backgroundColor: settings.bgColor }}>
              <IconComp className="w-8 h-8" style={{ color: settings.iconColor }} />
            </div>
            <h1 className="text-3xl font-bold text-white font-headline">{settings.name}</h1>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-zinc-300">
              <p className="font-semibold text-amber-400">Demonstração</p>
              <p>Admin: <span className="font-mono">{DEMO_ADMIN.email}</span> / <span className="font-mono">{DEMO_ADMIN.password}</span></p>
              <p>Cliente: qualquer e-mail e senha com 6+ caracteres.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="email" className="text-zinc-300">Email</Label>
                <div className="relative mt-1">
                  <Input 
                    id="email" 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="seu@email.com" 
                    className="bg-zinc-900 border-zinc-800 pl-10 h-12" 
                    required 
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                </div>
              </div>
              <div>
                <Label htmlFor="password" className="text-zinc-300">Senha</Label>
                <div className="relative mt-1">
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="••••••••" 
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
              <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-base rounded-xl mt-4">
                {isLoading ? <LoadingSpinner size="sm" className="text-current" /> : <>Entrar <ArrowRight className="w-5 h-5 ml-2" /></>}
              </Button>
            </form>
            <p className="text-center text-zinc-400 text-sm mt-6">
              Não tem uma conta? <Link href="/register" className="text-primary hover:text-primary/80 font-medium">Cadastre-se</Link>
            </p>
          </div>
          <p className="text-center text-zinc-500 text-xs mt-6">
            Sistema desenvolvido por <span className="text-zinc-300 font-medium">Ray Sousa</span> ·{" "}
            <a href="https://raysousa99.github.io/portfolio/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-medium">Ver portfólio →</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
