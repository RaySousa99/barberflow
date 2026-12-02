'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Scissors, Zap, Sparkles, Flame, Star, Gem, Crown, Wind, Smile, Award, LucideIcon 
} from 'lucide-react';
import { cn } from '@/lib/utils';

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

const Logo = ({ className }: { className?: string }) => {
  const [settings, setSettings] = useState({
    name: 'BarberShop',
    icon: 'scissors',
    iconColor: '#000000',
    bgColor: '#f59e0b',
    fontFamily: 'modern'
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
          bgColor: parsed.barbershop_bg_color || '#f59e0b',
          fontFamily: parsed.font_family || 'modern'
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
    <Link href="/" className={cn("flex items-center gap-3 text-xl font-bold text-white group", className)}>
      <div 
        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg group-hover:scale-105"
        style={{ backgroundColor: settings.bgColor }}
      >
        <IconComp 
          className="w-5 h-5" 
          style={{ color: settings.iconColor }} 
        />
      </div>
      <span className="font-headline tracking-tight text-2xl">
        {settings.name}
      </span>
    </Link>
  );
};

export default Logo;
