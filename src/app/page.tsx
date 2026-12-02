'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Scissors,
  Calendar,
  Clock,
  Star,
  MapPin,
  Phone,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { services } from '@/lib/mock-data';
import Footer from '@/components/footer';

export default function Home() {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('barber_settings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  const address = settings ? `${settings.address_street}, ${settings.address_number} - ${settings.address_neighborhood}, ${settings.address_city}/${settings.address_state}` : "Rua das Barbearias, 123, Centro - São Paulo/SP";

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/80 to-zinc-950" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Experiência Premium em Barbearia
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-headline">
              Estilo & Precisão
              <br />
              <span className="text-primary">Para Homens Modernos</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
              Transforme seu visual com os melhores profissionais. 
              Agende seu horário e viva uma experiência única de cuidado masculino.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/clientes/booking">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg">
                  <Calendar className="w-5 h-5 mr-2" />
                  Agendar Agora
                </Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-900 px-8 py-6 text-lg">
                  Ver Serviços
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-zinc-600 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-primary rounded-full" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-headline">Nossos Serviços</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Oferecemos uma variedade de serviços para atender todas as suas necessidades de cuidado pessoal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Scissors className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{service.name}</h3>
                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                  {service.description || "Serviço profissional com os melhores produtos."}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold text-lg">
                    R$ {service.price?.toFixed(2)}
                  </span>
                  <span className="flex items-center gap-1 text-zinc-500 text-sm">
                    <Clock className="w-4 h-4" />
                    {service.duration_minutes} min
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/clientes/booking">
              <Button variant="outline" className="border-zinc-700 text-white hover:bg-zinc-900">
                Ver Todos os Serviços
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: "Profissionais Qualificados",
                description: "Nossa equipe é treinada nas melhores técnicas do mercado."
              },
              {
                icon: Clock,
                title: "Agendamento Online",
                description: "Agende seu horário de forma rápida e prática, 24/7."
              },
              {
                icon: Sparkles,
                title: "Produtos Premium",
                description: "Utilizamos apenas produtos de alta qualidade em todos os serviços."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-zinc-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 font-headline">Onde Estamos</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-1">Endereço</h3>
              <p className="text-zinc-400 text-sm whitespace-pre-line">{address}</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-1">Horário</h3>
              <p className="text-zinc-400 text-sm">Seg - Sáb: 09h às 20h<br />Dom: Fechado</p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
              <Phone className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-white mb-1">Contato</h3>
              <p className="text-zinc-400 text-sm">{settings?.admin_phone || "(11) 99999-9999"}<br />{settings?.admin_email || "contato@barbershop.com"}</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
