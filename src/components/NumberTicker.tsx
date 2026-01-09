'use client';

import { useEffect, useState } from 'react';

interface NumberTickerProps {
  value: number;
  suffix?: string;
  className?: string;
  refreshInterval?: number; // Intervalo de refresco en milisegundos
}

export const NumberTicker = ({ 
  value, 
  suffix = '', 
  className = '',
  refreshInterval = 10000 // 10 segundos por defecto
}: NumberTickerProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [key, setKey] = useState(0); // Key para forzar re-render

  const animateValue = () => {
    const duration = 2000; // 2 segundos
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  };

  useEffect(() => {
    // Animación inicial
    const cleanup = animateValue();
    
    // Configurar refresco automático
    const refreshTimer = setInterval(() => {
      setKey(prev => prev + 1); // Forzar re-render
    }, refreshInterval);

    return () => {
      cleanup();
      clearInterval(refreshTimer);
    };
  }, [value, refreshInterval, key]);

  return (
    <span className={`font-bold text-blue-600 ${className}`}>
      {displayValue.toLocaleString()}{suffix}
    </span>
  );
};
