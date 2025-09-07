'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CircularNavigation } from '@/components/ui/CircularNavigation';
import { Hero } from '@/components/sections/Hero';
import { SobreNosotros } from '@/components/sections/SobreNosotros';
import { Servicios } from '@/components/sections/Servicios';
import { Proyectos } from '@/components/sections/Proyectos';
import { Testimonios } from '@/components/sections/Testimonios';
import { Contacto } from '@/components/sections/Contacto';

const sections = [
  { id: 'hero', title: 'Inicio' },
  { id: 'sobre-nosotros', title: 'Sobre Nosotros' },
  { id: 'servicios', title: 'Servicios' },
  { id: 'proyectos', title: 'Proyectos' },
  { id: 'testimonios', title: 'Testimonios' },
  { id: 'contacto', title: 'Contacto' }
];

interface Particle {
  id: number;
  left: string;
  top: string;
  duration: number;
  delay: number;
}

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return;
      
      e.preventDefault();
      setIsScrolling(true);
      
      if (e.deltaY > 0 && currentSection < sections.length - 1) {
        setCurrentSection(prev => prev + 1);
      } else if (e.deltaY < 0 && currentSection > 0) {
        setCurrentSection(prev => prev - 1);
      }
      
      setTimeout(() => setIsScrolling(false), 1000);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrolling) return;
      
      if (e.key === 'ArrowRight' && currentSection < sections.length - 1) {
        setIsScrolling(true);
        setCurrentSection(prev => prev + 1);
        setTimeout(() => setIsScrolling(false), 1000);
      } else if (e.key === 'ArrowLeft' && currentSection > 0) {
        setIsScrolling(true);
        setCurrentSection(prev => prev - 1);
        setTimeout(() => setIsScrolling(false), 1000);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSection, isScrolling]);

  // Generar partículas solo en el cliente para evitar errores de hidratación
  useEffect(() => {
    const generatedParticles: Particle[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(generatedParticles);
  }, []);

  const navigateToSection = (index: number) => {
    if (isScrolling) return;
    setIsScrolling(true);
    setCurrentSection(index);
    setTimeout(() => setIsScrolling(false), 1000);
  };

  return (
    <div className="horizontal-scroll-container relative bg-dark-100">
      {/* Fondo con partículas dinámicas */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-100 via-dark-200 to-dark-300" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-electric-blue/5 via-transparent to-transparent" />
        
        {/* Partículas flotantes */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-electric-cyan rounded-full opacity-30"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [-20, -100],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Navegación circular */}
      <CircularNavigation
        sections={sections}
        currentSection={currentSection}
        onNavigate={navigateToSection}
      />

      {/* Contenedor de secciones con scroll horizontal */}
      <div 
        className="horizontal-scroll-content"
        style={{ transform: `translateX(-${currentSection * 100}vw)` }}
      >
        {sections.map((section, index) => (
          <div key={section.id} className="section-container">
            <div className="section-content">
              {index === 0 && <Hero />}
              {index === 1 && <SobreNosotros />}
              {index === 2 && <Servicios />}
              {index === 3 && <Proyectos />}
              {index === 4 && <Testimonios />}
              {index === 5 && <Contacto />}
            </div>
          </div>
        ))}
      </div>

      {/* Indicador de progreso */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="flex space-x-2">
          {sections.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${
                index === currentSection 
                  ? 'bg-electric-blue shadow-glow' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              onClick={() => navigateToSection(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </div>

      {/* Indicador de scroll horizontal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: currentSection === 0 ? 1 : 0 }}
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 text-white/50 z-40"
      >
        <div className="flex items-center space-x-2">
          <span className="text-sm">Desliza horizontalmente</span>
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-electric-blue"
          >
            →
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
