'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

export function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Generar partículas iniciales solo en el cliente
    if (typeof window !== 'undefined') {
      const initialParticles: Particle[] = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.8 + 0.2
      }));
      setParticles(initialParticles);
    }

    // Animación de partículas
    const animateParticles = () => {
      setParticles(prev => prev.map(particle => {
        let newX = particle.x + particle.vx;
        let newY = particle.y + particle.vy;
        
        // Rebote en los bordes
        if (newX <= 0 || newX >= window.innerWidth) {
          particle.vx *= -1;
          newX = Math.max(0, Math.min(window.innerWidth, newX));
        }
        if (newY <= 0 || newY >= window.innerHeight) {
          particle.vy *= -1;
          newY = Math.max(0, Math.min(window.innerHeight, newY));
        }

        return {
          ...particle,
          x: newX,
          y: newY
        };
      }));
    };

    const interval = setInterval(animateParticles, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative w-full h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 flex items-center justify-center overflow-hidden">
      {/* Partículas de fondo */}
      <div className="absolute inset-0">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-neon-blue rounded-full"
            style={{
              left: particle.x,
              top: particle.y,
              opacity: particle.opacity,
              width: particle.size,
              height: particle.size,
              boxShadow: `0 0 ${particle.size * 2}px rgba(0, 255, 255, 0.5)`
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [particle.opacity, particle.opacity * 0.5, particle.opacity]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Líneas de conexión dinámicas */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 255, 255, 0.3)" />
            <stop offset="50%" stopColor="rgba(138, 43, 226, 0.5)" />
            <stop offset="100%" stopColor="rgba(0, 255, 255, 0.1)" />
          </linearGradient>
        </defs>
        {particles.slice(0, 10).map((particle, index) => (
          <motion.line
            key={`line-${particle.id}`}
            x1={particle.x}
            y1={particle.y}
            x2={mousePosition.x}
            y2={mousePosition.y}
            stroke="url(#lineGradient)"
            strokeWidth="1"
            opacity="0.3"
            animate={{
              opacity: [0.1, 0.5, 0.1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: index * 0.2
            }}
          />
        ))}
      </svg>

      {/* Contenido principal */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6">
        {/* Logo animado */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1
            className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white"
            animate={{
              textShadow: [
                "0 0 10px #00d4ff, 0 0 20px #00d4ff, 0 0 30px #00d4ff",
                "0 0 20px #8b5cf6, 0 0 30px #8b5cf6, 0 0 40px #8b5cf6",
                "0 0 10px #00d4ff, 0 0 20px #00d4ff, 0 0 30px #00d4ff"
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            QUARKL
          </motion.h1>
          <motion.div
            className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-white/80 mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            CLOUD
          </motion.div>
        </motion.div>

        {/* Eslogan con efecto typewriter */}
        <motion.div
          className="mb-8 sm:mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.p
            className="text-base xs:text-lg sm:text-xl md:text-2xl text-white/90 font-light tracking-wide px-2"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 1.5, duration: 2, ease: "easeInOut" }}
            style={{ overflow: "hidden", whiteSpace: "nowrap", margin: "0 auto" }}
          >
            &ldquo;Innovamos el futuro digital contigo&rdquo;
          </motion.p>
        </motion.div>

        {/* Botón explorar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <motion.button
            className="group relative px-6 xs:px-8 py-3 xs:py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full text-white font-semibold text-base xs:text-lg overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const nextSection = document.getElementById('sobre-nosotros');
              nextSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {/* Efecto de brillo */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{
                x: ['-100%', '100%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Texto del botón */}
            <span className="relative z-10 flex items-center space-x-2">
              <span>Explorar</span>
              <motion.svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{
                  x: [0, 5, 0]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
            </span>
            
            {/* Efecto glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300" />
          </motion.button>
        </motion.div>

        {/* Indicador de scroll */}
        <motion.div
          className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 flex items-center space-x-2 text-white/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <span className="text-xs sm:text-sm font-light hidden xs:block">Desliza horizontalmente</span>
          <motion.div
            animate={{
              x: [0, 10, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Efecto de vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-dark-900/50 pointer-events-none" />
    </section>
  );
}