'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar el plugin ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const useGSAP = () => {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return () => {
      // Cleanup ScrollTrigger
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return elementRef;
};

// Animaciones predefinidas
export const fadeInUp = (element: HTMLElement, delay: number = 0) => {
  return gsap.fromTo(element, 
    { 
      y: 60, 
      opacity: 0 
    }, 
    { 
      y: 0, 
      opacity: 1, 
      duration: 1, 
      delay,
      ease: "power3.out"
    }
  );
};

export const fadeInLeft = (element: HTMLElement, delay: number = 0) => {
  return gsap.fromTo(element, 
    { 
      x: -60, 
      opacity: 0 
    }, 
    { 
      x: 0, 
      opacity: 1, 
      duration: 1, 
      delay,
      ease: "power3.out"
    }
  );
};

export const fadeInRight = (element: HTMLElement, delay: number = 0) => {
  return gsap.fromTo(element, 
    { 
      x: 60, 
      opacity: 0 
    }, 
    { 
      x: 0, 
      opacity: 1, 
      duration: 1, 
      delay,
      ease: "power3.out"
    }
  );
};

export const scaleIn = (element: HTMLElement, delay: number = 0) => {
  return gsap.fromTo(element, 
    { 
      scale: 0.8, 
      opacity: 0 
    }, 
    { 
      scale: 1, 
      opacity: 1, 
      duration: 1, 
      delay,
      ease: "back.out(1.7)"
    }
  );
};

export const staggerChildren = (parent: HTMLElement, children: string, delay: number = 0.1) => {
  return gsap.fromTo(children, 
    { 
      y: 30, 
      opacity: 0 
    }, 
    { 
      y: 0, 
      opacity: 1, 
      duration: 0.8, 
      stagger: delay,
      ease: "power3.out"
    }
  );
};
