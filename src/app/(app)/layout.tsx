'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  Scissors, 
  Menu, 
  X, 
  Home, 
  Calendar, 
  ShoppingBag, 
  User, 
  LogOut,
  LayoutDashboard,
  Package,
  Clock,
  Users,
  Ticket,
  Settings,
  ChevronLeft,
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
  Receipt
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  scissors: Scissors,
  zap: Zap,
  sparkles: Sparkles,
  flame: Flame,
  star: Star,
  gem: Gem,
  crown: Crown,
  wind: Wind,
  smile: Smile,
  award: Award,
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ full_name: string; role: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [barberSettings, setBarberSettings] = useState({
    name: "BarberShop",
    icon: "scissors",
    iconColor: "#000000"
  });
  
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('barber_logged_in') === 'true';
    const userRole = localStorage.getItem('barber_user_role');
    
    const loadSettings = () => {
      const saved = localStorage.getItem('barber_settings');
      if (saved) {
        const settings = JSON.parse(saved);
        setBarberSettings({
          name: settings.barbershop_name || "BarberShop",
          icon: settings.barbershop_icon || "scissors",
          iconColor: settings.barbershop_icon_color || "#000000"
        });
      }
    };

    loadSettings();
    const interval = setInterval(loadSettings, 1000);

    if (!isLoggedIn || !userRole) {
      router.push("/login");
      return;
    }

    const isAdminPath = pathname.startsWith('/admin');
    if (isAdminPath && userRole !== 'admin') {
      router.push("/clientes/dashboard");
      return;
    }

    setUser({
      full_name: userRole === 'admin' ? 'Administrador' : 'John Doe',
      role: userRole
    });

    setLoading(false);
    return () => clearInterval(interval);
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('barber_logged_in');
    localStorage.removeItem('barber_user_role');
    setUser(null);
    router.push("/login");
  };
  
  if (loading || !user) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isAdminArea = pathname.startsWith('/admin');
  const LogoIcon = iconMap[barberSettings.icon] || Scissors;

  const clientNavItems = [
    { name: "Meus Agendamentos", href: "/clientes/dashboard", icon: Home },
    { name: "Agendar Horário", href: "/clientes/booking", icon: Calendar },
    { name: "Loja de Produtos", href: "/clientes/products", icon: ShoppingBag },
    { name: "Minhas Compras", href: "/clientes/orders", icon: Receipt },
    { name: "Minha Conta", href: "/clientes/profile", icon: User }
  ];

  const adminNavItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Agendamentos", href: "/admin/appointments", icon: Calendar },
    { name: "Pedidos", href: "/admin/orders", icon: ShoppingBag },
    { name: "Agenda", href: "/admin/schedule", icon: Clock },
    { name: "Serviços", href: "/admin/services", icon: Scissors },
    { name: "Combos", href: "/admin/combos", icon: Package },
    { name: "Produtos", href: "/admin/products", icon: Package },
    { name: "Clientes", href: "/admin/clients", icon: Users },
    { name: "Cupons", href: "/admin/coupons", icon: Ticket },
    { name: "Configurações", href: "/admin/settings", icon: Settings }
  ];

  const navItems = isAdminArea ? adminNavItems : clientNavItems;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-zinc-950 border-r border-zinc-800">
        <div className="flex items-center gap-3 h-16 px-6 border-b border-zinc-800">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <LogoIcon className="w-5 h-5" style={{ color: barberSettings.iconColor }} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight font-headline truncate">
            {barberSettings.name}
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto no-scrollbar">
          {user.role === 'admin' && isAdminArea && (
            <Link
              href="/clientes/dashboard"
              className="flex items-center gap-3 px-4 py-3 mb-6 rounded-xl text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors group"
            >
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Visão do Cliente
            </Link>
          )}

          {user.role === 'admin' && !isAdminArea && (
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-3 px-4 py-3 mb-6 rounded-xl bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest hover:bg-primary/20 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              Painel Admin
            </Link>
          )}

          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                pathname === item.href
                  ? "bg-primary/10 text-primary"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-900/50">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.full_name}</p>
              <p className="text-xs text-zinc-500 truncate">{user.role === 'admin' ? "Administrador" : "Cliente"}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="text-zinc-400 hover:text-red-400"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-800">
        <div className="flex items-center justify-between h-16 px-4">
          <Link href={isAdminArea ? "/admin/dashboard" : "/clientes/dashboard"} className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <LogoIcon className="w-4 h-4" style={{ color: barberSettings.iconColor }} />
            </div>
            <span className="text-lg font-bold text-white font-headline truncate max-w-[150px]">
              {barberSettings.name}
            </span>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-zinc-400"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-lg pt-16">
          <nav className="p-4 space-y-1 overflow-y-auto no-scrollbar h-full">
            {user.role === 'admin' && (
              <Link
                href={isAdminArea ? "/clientes/dashboard" : "/admin/dashboard"}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 mb-4 rounded-xl bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider"
              >
                {isAdminArea ? <Home className="w-5 h-5" /> : <LayoutDashboard className="w-5 h-5" />}
                {isAdminArea ? "Ir para visão do cliente" : "Ir para visão admin"}
              </Link>
            )}

            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all",
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-red-400 hover:bg-red-500/10"
            >
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="lg:pl-64 pt-16 lg:pt-0">
        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
