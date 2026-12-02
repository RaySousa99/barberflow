'use client';

import { useState, useEffect } from 'react';
import { 
  Instagram, Scissors, Zap, Sparkles, Flame, Star, Gem, Crown, Wind, Smile, Award, LucideIcon 
} from 'lucide-react';
import Link from 'next/link';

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

const Footer = () => {
  const [settings, setSettings] = useState({
    name: 'BarberShop',
    icon: 'scissors',
    iconColor: '#000000',
    bgColor: '#f59e0b'
  });

  useEffect(() => {
    const loadSettings = () => {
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
    };

    loadSettings();
    window.addEventListener('storage', loadSettings);
    const interval = setInterval(loadSettings, 1000);

    return () => {
      window.removeEventListener('storage', loadSettings);
      clearInterval(interval);
    };
  }, []);

  const IconComp = iconMap[settings.icon] || Scissors;

  return (
    <footer className="py-12 px-4 border-t border-zinc-800 bg-zinc-950">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center sm:items-start gap-4">
            <Link href="/" className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: settings.bgColor }}
                >
                    <IconComp className="w-5 h-5" style={{ color: settings.iconColor }} />
                </div>
                <span className="text-2xl font-bold text-white font-headline tracking-tight">{settings.name}</span>
            </Link>
            <p className="text-zinc-500 text-sm max-w-xs text-center sm:text-left">
              Elevando o conceito de barbearia com estilo, precisão e conforto para o homem moderno.
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-4">
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <p className="text-zinc-600 text-xs">
              © {new Date().getFullYear()} {settings.name}. Todos os direitos reservados.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm text-zinc-400">
          <span>Sistema desenvolvido por <b className="text-white">Ray Sousa</b></span>
          <a
            href="https://raysousa99.github.io/portfolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center h-10 px-4 rounded-full border border-zinc-700 bg-zinc-900 text-white font-semibold hover:border-primary hover:text-primary transition-all"
          >
            Ver portfólio →
          </a>
        </div>
      </footer>
  );
};

export default Footer;
