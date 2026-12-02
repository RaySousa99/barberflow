'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Save, Scissors, CreditCard, Sparkles, Layout, Truck,
  Zap, Flame, Star, Gem, Crown, Wind, Smile, Award,
  LucideIcon, User, MapPin, ShoppingBag, Lock, Search,
  Eye, EyeOff, ShieldCheck, BadgeCheck, Trophy, Coffee
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import LoadingSpinner from "@/components/ui/loading-spinner";
import PageHeader from "@/components/common/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const defaultSettings = {
  admin_name: "Administrador",
  admin_email: "admin@barberflow.demo",
  admin_phone: "(11) 99999-9999",
  barbershop_name: "BarberShop",
  barbershop_icon: "scissors",
  barbershop_bg_color: "#f59e0b",
  barbershop_icon_color: "#000000",
  font_family: "modern",
  address_zip: "",
  address_street: "",
  address_number: "",
  address_neighborhood: "",
  address_city: "",
  address_state: "",
  products_enabled: true,
  combos_enabled: true,
  first_appointment_discount: 10,
  first_appointment_discount_enabled: true,
  combo_discount: 15,
  combo_discount_enabled: true,
  delivery_fee: 5.00,
  pix_key: "",
  mercadopago_access_token: "",
};

const availableIcons = [
  { id: "scissors", icon: Scissors, label: "Tesoura" },
  { id: "zap", icon: Zap, label: "Raio" },
  { id: "sparkles", icon: Sparkles, label: "Brilho" },
  { id: "flame", icon: Flame, label: "Fogo" },
  { id: "star", icon: Star, label: "Estrela" },
  { id: "gem", icon: Gem, label: "Diamante" },
  { id: "crown", icon: Crown, label: "Coroa" },
  { id: "wind", icon: Wind, label: "Vento" },
  { id: "smile", icon: Smile, label: "Sorriso" },
  { id: "award", icon: Award, label: "Prêmio" },
  { id: "shield", icon: ShieldCheck, label: "Escudo" },
  { id: "badge", icon: BadgeCheck, label: "Selo" },
  { id: "trophy", icon: Trophy, label: "Troféu" },
  { id: "coffee", icon: Coffee, label: "Café" }
];

const fontOptions = [
  { id: "modern", label: "Moderna (Montserrat)", preview: "Abc 123", headline: "Montserrat" },
  { id: "classic", label: "Clássica (Playfair Display)", preview: "Abc 123", headline: "Playfair Display" },
  { id: "bold", label: "Arrojada (Oswald)", preview: "Abc 123", headline: "Oswald" },
  { id: "standard", label: "Simples (PT Sans)", preview: "Abc 123", headline: "PT Sans" }
];

const presetBgColors = ["#f59e0b", "#ef4444", "#3b82f6", "#10b981", "#8b5cf6", "#ec4899", "#6366f1", "#14b8a6", "#f97316", "#ffffff", "#18181b", "#4a4a4a"];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
  const [showPasswords, setShowPasswords] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSearchingCep, setIsSearchingCep] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('barber_settings');
    if (saved) {
      setSettings({ ...defaultSettings, ...JSON.parse(saved) });
    }
    setIsLoading(false);
  }, []);

  const handleSave = async () => {
    if (passwords.new && passwords.new !== passwords.confirm) {
      toast({ title: "Erro na Senha", description: "As senhas não coincidem.", variant: "destructive" });
      return;
    }

    setIsSaving(true);
    // Simula delay de salvamento
    await new Promise(resolve => setTimeout(resolve, 800));
    
    localStorage.setItem('barber_settings', JSON.stringify(settings));
    
    if (passwords.new) {
        setPasswords({ current: "", new: "", confirm: "" });
    }
    
    setIsSaving(false);
    // Notificação de sucesso removida conforme sua regra
  };

  const handleCepBlur = async () => {
    const cep = settings.address_zip.replace(/\D/g, "");
    if (cep.length !== 8) return;
    setIsSearchingCep(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      if (!data.erro) {
        setSettings({ 
            ...settings, 
            address_street: data.logradouro, 
            address_neighborhood: data.bairro, 
            address_city: data.localidade, 
            address_state: data.uf 
        });
      }
    } finally {
      setIsSearchingCep(false);
    }
  };

  if (isLoading) return <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>;

  const selectedIconObj = availableIcons.find(i => i.id === settings.barbershop_icon) || availableIcons[0];
  const PreviewIcon = selectedIconObj.icon;

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <PageHeader title="Configurações" subtitle="Personalize o visual e as regras do seu negócio." />
      <Tabs defaultValue="perfil" className="space-y-6">
        <TabsList className="bg-zinc-900 border border-zinc-800 p-1 w-full justify-start overflow-x-auto no-scrollbar">
          <TabsTrigger value="perfil" className="gap-2"><User className="w-4 h-4" /> Perfil</TabsTrigger>
          <TabsTrigger value="barbearia" className="gap-2"><Layout className="w-4 h-4" /> Barbearia</TabsTrigger>
          <TabsTrigger value="endereco" className="gap-2"><MapPin className="w-4 h-4" /> Endereço</TabsTrigger>
          <TabsTrigger value="loja" className="gap-2"><ShoppingBag className="w-4 h-4" /> Loja</TabsTrigger>
          <TabsTrigger value="entrega" className="gap-2"><Truck className="w-4 h-4" /> Entrega</TabsTrigger>
          <TabsTrigger value="pagamentos" className="gap-2"><CreditCard className="w-4 h-4" /> Pagamentos</TabsTrigger>
        </TabsList>

        <TabsContent value="perfil" className="space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Perfil do Administrador</h2>
            <div className="grid gap-4">
              <div className="space-y-2"><Label>Nome Completo</Label><Input value={settings.admin_name} onChange={(e) => setSettings({ ...settings, admin_name: e.target.value })} className="bg-zinc-900 border-zinc-800" /></div>
              <div className="space-y-2"><Label>E-mail (Login Principal)</Label><Input value={settings.admin_email} disabled className="bg-zinc-800 border-zinc-700 opacity-50" /></div>
              <div className="space-y-2"><Label>WhatsApp</Label><Input value={settings.admin_phone} onChange={(e) => setSettings({ ...settings, admin_phone: e.target.value })} className="bg-zinc-900 border-zinc-800" /></div>
            </div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2"><Lock className="w-5 h-5 text-primary" /> Segurança</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowPasswords(!showPasswords)}>{showPasswords ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />} {showPasswords ? "Esconder" : "Mostrar"}</Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Nova Senha</Label><Input type={showPasswords ? "text" : "password"} value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} className="bg-zinc-900 border-zinc-800" /></div>
              <div className="space-y-2"><Label>Confirmar</Label><Input type={showPasswords ? "text" : "password"} value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} className="bg-zinc-900 border-zinc-800" /></div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="barbearia">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-8">
                <h2 className="text-xl font-bold text-white flex items-center gap-2"><Layout className="w-5 h-5 text-primary" /> Identidade Visual</h2>
                <div className="space-y-6">
                  <div><Label>Nome da Barbearia</Label><Input value={settings.barbershop_name} onChange={(e) => setSettings({ ...settings, barbershop_name: e.target.value })} className="bg-zinc-900 border-zinc-800 h-12 text-lg" /></div>
                  <div className="space-y-4">
                    <Label>Fonte</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {fontOptions.map((font) => (
                        <button key={font.id} onClick={() => setSettings({ ...settings, font_family: font.id })} className={`p-4 rounded-xl border-2 text-left flex flex-col gap-1 ${settings.font_family === font.id ? "border-primary bg-primary/10" : "border-zinc-800 bg-zinc-900/50"}`}>
                          <span className="text-xs text-zinc-500 uppercase font-bold">{font.label}</span>
                          <span className="text-2xl font-bold text-white" style={{ fontFamily: font.headline }}>{font.preview}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label>Ícone</Label>
                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                      {availableIcons.map((item) => (
                        <button key={item.id} onClick={() => setSettings({ ...settings, barbershop_icon: item.id })} className={`p-3 rounded-xl border-2 flex items-center justify-center ${settings.barbershop_icon === item.id ? "border-primary bg-primary/10" : "border-zinc-800 bg-zinc-900/50"}`}>
                          <item.icon className={`w-6 h-6 ${settings.barbershop_icon === item.id ? "text-primary" : "text-zinc-500"}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label>Cor Principal</Label>
                    <div className="flex flex-wrap gap-2">
                      {presetBgColors.map((color) => (
                        <button key={color} onClick={() => setSettings({ ...settings, barbershop_bg_color: color })} className={`w-10 h-10 rounded-full border-2 transition-all ${settings.barbershop_bg_color === color ? "border-white scale-110 shadow-lg" : "border-transparent"}`} style={{ backgroundColor: color }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sticky top-24">
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">Prévia da Marca</h3>
                <div className="flex flex-col items-center gap-6">
                  <div className="w-32 h-32 rounded-3xl flex items-center justify-center shadow-2xl" style={{ backgroundColor: settings.barbershop_bg_color }}>
                    <PreviewIcon className="w-16 h-16" style={{ color: settings.barbershop_icon_color }} />
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white" style={{ fontFamily: fontOptions.find(f => f.id === settings.font_family)?.headline }}>{settings.barbershop_name}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="endereco">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" /> Localização</h2>
            <div className="grid gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>CEP</Label>
                  <div className="relative">
                    <Input value={settings.address_zip} onChange={(e) => setSettings({ ...settings, address_zip: e.target.value })} onBlur={handleCepBlur} placeholder="00000-000" className="bg-zinc-900 border-zinc-800" />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">{isSearchingCep ? <LoadingSpinner size="sm" /> : <Search className="w-4 h-4 text-zinc-600" />}</div>
                  </div>
                </div>
                <div className="sm:col-span-2 space-y-2"><Label>Rua</Label><Input value={settings.address_street} onChange={(e) => setSettings({ ...settings, address_street: e.target.value })} className="bg-zinc-900 border-zinc-800" /></div>
                <div className="space-y-2"><Label>Nº</Label><Input value={settings.address_number} onChange={(e) => setSettings({ ...settings, address_number: e.target.value })} className="bg-zinc-900 border-zinc-800" /></div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="loja">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-8">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><ShoppingBag className="w-5 h-5 text-primary" /> Gestão da Loja</h2>
            <div className="space-y-6">
               <div className="flex items-center justify-between p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                  <div className="space-y-0.5">
                    <Label className="text-base font-bold">Habilitar Venda de Produtos</Label>
                    <p className="text-sm text-zinc-500">Permite que clientes comprem itens pelo site.</p>
                  </div>
                  <Switch checked={settings.products_enabled} onCheckedChange={(val) => setSettings({...settings, products_enabled: val})} />
               </div>
               <div className="flex items-center justify-between p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                  <div className="space-y-0.5">
                    <Label className="text-base font-bold">Habilitar Combos</Label>
                    <p className="text-sm text-zinc-500">Permite oferecer pacotes de serviços.</p>
                  </div>
                  <Switch checked={settings.combos_enabled} onCheckedChange={(val) => setSettings({...settings, combos_enabled: val})} />
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2">
                    <Label>Desconto 1º Agendamento (%)</Label>
                    <Input type="number" value={settings.first_appointment_discount} onChange={(e) => setSettings({...settings, first_appointment_discount: parseInt(e.target.value) || 0})} className="bg-zinc-900 border-zinc-800" />
                  </div>
                  <div className="space-y-2">
                    <Label>Desconto Médio de Combo (%)</Label>
                    <Input type="number" value={settings.combo_discount} onChange={(e) => setSettings({...settings, combo_discount: parseInt(e.target.value) || 0})} className="bg-zinc-900 border-zinc-800" />
                  </div>
               </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="pagamentos">
           <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2"><CreditCard className="w-5 h-5 text-primary" /> Formas de Pagamento</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Chave PIX (Para recebimento manual)</Label>
                <Input value={settings.pix_key} onChange={(e) => setSettings({ ...settings, pix_key: e.target.value })} placeholder="E-mail, CPF ou Aleatória" className="bg-zinc-900 border-zinc-800" />
              </div>
              <div className="space-y-2 pt-4 border-t border-zinc-800">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center font-bold text-[10px] text-white">MP</div>
                   <Label className="text-lg">Mercado Pago</Label>
                </div>
                <Label className="text-zinc-500 text-xs">Access Token de Produção</Label>
                <Input type="password" value={settings.mercadopago_access_token} onChange={(e) => setSettings({ ...settings, mercadopago_access_token: e.target.value })} placeholder="APP_USR-..." className="bg-zinc-900 border-zinc-800" />
                <p className="text-[10px] text-zinc-600">Necessário para processar cartões de crédito automaticamente.</p>
              </div>
            </div>
          </div>
        </TabsContent>

        <div className="pt-6">
          <Button onClick={handleSave} disabled={isSaving} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-16 text-lg rounded-xl">
            {isSaving ? <LoadingSpinner size="sm" className="text-current" /> : <><Save className="w-6 h-6 mr-2" /> Salvar Configurações</>}
          </Button>
        </div>
      </Tabs>
    </div>
  );
}
