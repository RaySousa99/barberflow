'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, ArrowLeft, Ticket, CreditCard, CheckCircle2, Truck, Store, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import PageHeader from "@/components/common/PageHeader";
import LoadingSpinner from "@/components/ui/loading-spinner";
import Image from "next/image";
import { mockCoupons } from "@/lib/mock-data";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function CheckoutPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [cart, setCart] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [isValidatingCoupon, setIsValidatingCoupon] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [deliveryFee, setDeliveryFee] = useState(5.00);
  
  const [address, setAddress] = useState({
    zip: "",
    street: "",
    number: "",
    neighborhood: "",
    city: "",
    state: "",
    complement: ""
  });
  const [isSearchingCep, setIsSearchingCep] = useState(false);

  useEffect(() => {
    const savedSettings = localStorage.getItem('barber_settings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      if (settings.delivery_fee !== undefined) {
        setDeliveryFee(parseFloat(settings.delivery_fee));
      }
    }

    const savedCart = localStorage.getItem("barbershop_cart");
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      setCart(parsedCart);
      if (parsedCart.length === 0) {
        router.push("/clientes/products");
      }
    } else {
      router.push("/clientes/products");
    }
    setIsLoading(false);
  }, [router]);

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discount_type === "percentage") {
      return (subtotal * appliedCoupon.discount_value) / 100;
    }
    return appliedCoupon.discount_value;
  };

  const shippingFeeValue = shippingMethod === 'delivery' ? deliveryFee : 0;
  const discount = calculateDiscount();
  const total = subtotal - discount + shippingFeeValue;

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    
    setIsValidatingCoupon(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    const coupon = mockCoupons.find(c => c.code === couponCode.toUpperCase() && c.active);

    if (coupon) {
      if (subtotal < (coupon.min_purchase || 0)) {
        toast({
          title: "Cupom inválido",
          description: `Compra mínima de R$ ${coupon.min_purchase?.toFixed(2)} necessária.`,
          variant: "destructive"
        });
      } else {
        setAppliedCoupon(coupon);
      }
    } else {
      toast({
        title: "Cupom não encontrado",
        description: "Verifique o código e tente novamente.",
        variant: "destructive"
      });
    }
    setIsValidatingCoupon(false);
  };

  const handleCepBlur = async () => {
    const cep = address.zip.replace(/\D/g, "");
    if (cep.length !== 8) return;

    setIsSearchingCep(true);
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        toast({ title: "CEP não encontrado", description: "Verifique o número e tente novamente.", variant: "destructive" });
      } else {
        setAddress({
          ...address,
          street: data.logradouro,
          neighborhood: data.bairro,
          city: data.localidade,
          state: data.uf
        });
      }
    } catch (error) {
      toast({ title: "Erro ao buscar CEP", description: "Não foi possível conectar ao serviço de busca.", variant: "destructive" });
    } finally {
      setIsSearchingCep(false);
    }
  };

  const handleFinishPurchase = () => {
    if (shippingMethod === 'delivery') {
      if (!address.zip || !address.street || !address.number || !address.city) {
        toast({
          title: "Endereço incompleto",
          description: "Por favor, preencha todos os campos obrigatórios para a entrega.",
          variant: "destructive"
        });
        return;
      }
    }

    const addressStr = shippingMethod === 'delivery' 
      ? `${address.street}, ${address.number} - ${address.city}/${address.state}`
      : 'Retirada na Unidade';
      
    router.push(`/clientes/payment?type=products&total=${total.toFixed(2)}&shipping=${shippingMethod}&address=${encodeURIComponent(addressStr)}`);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <PageHeader 
        title="Finalizar Compra" 
        subtitle="Revise seus itens e escolha a forma de entrega."
      >
        <Button 
          variant="outline" 
          onClick={() => router.push("/clientes/products")}
          className="border-zinc-800 text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Continuar Comprando
        </Button>
      </PageHeader>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-800 bg-zinc-900/30">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                Seus Itens ({cart.length})
              </h2>
            </div>
            <div className="divide-y divide-zinc-800">
              {cart.map((item) => (
                <div key={item.product.id} className="p-6 flex items-center gap-4">
                  <div className="w-20 h-20 bg-zinc-800 rounded-xl overflow-hidden relative flex-shrink-0">
                    {item.product.image_url ? (
                      <Image 
                        src={item.product.image_url} 
                        alt={item.product.name} 
                        fill 
                        className="object-cover" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ShoppingBag className="w-8 h-8 text-zinc-700" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate">{item.product.name}</h3>
                    <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold mt-1">{item.product.category}</p>
                    <p className="text-zinc-400 text-sm mt-1">Quantidade: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">R$ {(item.product.price * item.quantity).toFixed(2)}</p>
                    <p className="text-zinc-500 text-xs">R$ {item.product.price.toFixed(2)} cada</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" />
              Forma de Entrega
            </h2>
            
            <RadioGroup 
              value={shippingMethod} 
              onValueChange={(val: any) => setShippingMethod(val)}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
            >
              <div>
                <RadioGroupItem value="pickup" id="pickup" className="peer sr-only" />
                <Label
                  htmlFor="pickup"
                  className="flex flex-col items-center justify-between rounded-xl border-2 border-zinc-800 bg-zinc-900/40 p-4 hover:bg-zinc-900 hover:border-zinc-700 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                >
                  <Store className="mb-3 h-6 w-6 text-zinc-400" />
                  <div className="text-center">
                    <p className="text-sm font-bold text-white">Retirada na Loja</p>
                    <p className="text-xs text-zinc-500 mt-1">Grátis - Retirada imediata</p>
                  </div>
                </Label>
              </div>

              <div>
                <RadioGroupItem value="delivery" id="delivery" className="peer sr-only" />
                <Label
                  htmlFor="delivery"
                  className="flex flex-col items-center justify-between rounded-xl border-2 border-zinc-800 bg-zinc-900/40 p-4 hover:bg-zinc-900 hover:border-zinc-700 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                >
                  <Truck className="mb-3 h-6 w-6 text-zinc-400" />
                  <div className="text-center">
                    <p className="text-sm font-bold text-white">Entrega em Casa</p>
                    <p className="text-xs text-zinc-500 mt-1">Taxa fixa de R$ {deliveryFee.toFixed(2)}</p>
                  </div>
                </Label>
              </div>
            </RadioGroup>

            {shippingMethod === 'delivery' && (
              <div className="space-y-4 pt-6 border-t border-zinc-800 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4 text-primary" />
                  <h3 className="font-bold text-white text-sm uppercase tracking-widest">Endereço de Entrega</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-400 text-xs">CEP *</Label>
                    <div className="relative">
                      <Input
                        value={address.zip}
                        onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                        onBlur={handleCepBlur}
                        placeholder="00000-000"
                        className="bg-zinc-950 border-zinc-800 h-11 text-white focus:ring-primary/20"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        {isSearchingCep ? <LoadingSpinner size="sm" /> : <Search className="w-4 h-4 text-zinc-600" />}
                      </div>
                    </div>
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <Label className="text-zinc-400 text-xs">Rua / Logradouro *</Label>
                    <Input
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      placeholder="Ex: Av. Paulista"
                      className="bg-zinc-950 border-zinc-800 h-11 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-400 text-xs">Número *</Label>
                    <Input
                      value={address.number}
                      onChange={(e) => setAddress({ ...address, number: e.target.value })}
                      placeholder="123"
                      className="bg-zinc-950 border-zinc-800 h-11 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-400 text-xs">Bairro *</Label>
                    <Input
                      value={address.neighborhood}
                      onChange={(e) => setAddress({ ...address, neighborhood: e.target.value })}
                      className="bg-zinc-950 border-zinc-800 h-11 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-400 text-xs">Complemento / Ref.</Label>
                    <Input
                      value={address.complement}
                      onChange={(e) => setAddress({ ...address, complement: e.target.value })}
                      placeholder="Ex: Apto 101, Próximo ao mercado"
                      className="bg-zinc-950 border-zinc-800 h-11 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-400 text-xs">Cidade *</Label>
                    <Input
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="bg-zinc-950 border-zinc-800 h-11 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-400 text-xs">Estado (UF) *</Label>
                    <Input
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value.toUpperCase() })}
                      maxLength={2}
                      className="bg-zinc-950 border-zinc-800 h-11 text-white"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Ticket className="w-5 h-5 text-primary" />
              Cupom de Desconto
            </h2>
            <div className="flex gap-3">
              <Input
                placeholder="Insira o código do cupom"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                className="bg-zinc-950 border-zinc-800 h-12 uppercase font-mono tracking-wider focus:ring-primary/20"
                disabled={!!appliedCoupon}
              />
              {appliedCoupon ? (
                <Button 
                  variant="outline" 
                  className="h-12 border-red-500/30 text-red-500 hover:bg-red-500/10"
                  onClick={() => {
                    setAppliedCoupon(null);
                    setCouponCode("");
                  }}
                >
                  Remover
                </Button>
              ) : (
                <Button 
                  onClick={handleApplyCoupon}
                  disabled={!couponCode || isValidatingCoupon}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 px-6"
                >
                  {isValidatingCoupon ? <LoadingSpinner size="sm" className="text-current" /> : "Aplicar"}
                </Button>
              )}
            </div>
            {appliedCoupon && (
              <div className="mt-3 flex items-center gap-2 text-green-500 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4" />
                Cupom {appliedCoupon.code} aplicado com sucesso!
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sticky top-24">
            <h2 className="text-xl font-bold text-white mb-6">Resumo do Pedido</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="text-white">R$ {subtotal.toFixed(2)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-green-500 font-medium">
                  <span>Desconto ({appliedCoupon.code})</span>
                  <span>- R$ {discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>Entrega / Frete</span>
                <span className={shippingFeeValue > 0 ? "text-white" : "text-green-500 font-bold uppercase text-[10px]"}>
                  {shippingFeeValue > 0 ? `R$ ${shippingFeeValue.toFixed(2)}` : "Grátis"}
                </span>
              </div>
              <div className="h-px bg-zinc-800 my-2" />
              <div className="flex justify-between items-center text-lg font-bold">
                <span className="text-white">Total</span>
                <span className="text-primary text-2xl">R$ {total.toFixed(2)}</span>
              </div>
            </div>

            <Button 
              onClick={handleFinishPurchase}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-14 text-lg shadow-lg shadow-primary/10"
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Ir para o Pagamento
            </Button>
            
            <div className="mt-6 p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <p className="text-[10px] text-zinc-500 text-center uppercase tracking-widest font-bold">
                    Pagamento 100% Seguro
                </p>
                <div className="flex justify-center gap-3 mt-3 opacity-30 grayscale">
                    <div className="w-8 h-5 bg-zinc-700 rounded" />
                    <div className="w-8 h-5 bg-zinc-700 rounded" />
                    <div className="w-8 h-5 bg-zinc-700 rounded" />
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
