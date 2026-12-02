'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

function hexToHsl(hex: string): string {
  let r = 0, g = 0, b = 0;
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else if (hex.length === 7) {
    r = parseInt(hex[1] + hex[2], 16);
    g = parseInt(hex[3] + hex[4], 16);
    b = parseInt(hex[5] + hex[6], 16);
  }
  r /= 255; g /= 255; b /= 255;
  const cmin = Math.min(r, g, b), cmax = Math.max(r, g, b), delta = cmax - cmin;
  let h = 0, s = 0, l = 0;
  if (delta === 0) h = 0;
  else if (cmax === r) h = ((g - b) / delta) % 6;
  else if (cmax === g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;
  h = Math.round(h * 60);
  if (h < 0) h += 360;
  l = (cmax + cmin) / 2;
  s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  s = +(s * 100).toFixed(1);
  l = +(l * 100).toFixed(1);
  return `${h} ${s}% ${l}%`;
}

export default function ThemeInjector() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const applyTheme = () => {
      const saved = localStorage.getItem('barber_settings');
      if (!saved) return;
      
      const settings = JSON.parse(saved);
      const root = document.documentElement;

      if (settings.barbershop_bg_color) {
        const hsl = hexToHsl(settings.barbershop_bg_color);
        root.style.setProperty('--primary', hsl);
        root.style.setProperty('--accent', hsl);
        root.style.setProperty('--ring', hsl);
        const l = parseFloat(hsl.split(' ')[2]);
        root.style.setProperty('--primary-foreground', l > 60 ? '0 0% 10%' : '0 0% 100%');
      }

      if (settings.font_family) {
        const fonts: Record<string, { headline: string; body: string }> = {
          'modern': { headline: 'Montserrat', body: 'PT Sans' },
          'classic': { headline: 'Playfair Display', body: 'PT Sans' },
          'bold': { headline: 'Oswald', body: 'Roboto' },
          'standard': { headline: 'PT Sans', body: 'PT Sans' }
        };
        const selected = fonts[settings.font_family] || fonts['modern'];
        root.style.setProperty('--font-headline', selected.headline);
        root.style.setProperty('--font-body', selected.body);
        document.body.style.fontFamily = `'${selected.body}', sans-serif`;
      }
    };

    applyTheme();
    const interval = setInterval(applyTheme, 1000);
    return () => clearInterval(interval);
  }, [pathname]);

  return null;
}
