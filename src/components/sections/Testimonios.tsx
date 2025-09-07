'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Sphere, Ring, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { 
  StarIcon,
  ChatBubbleOvalLeftIcon,
  UserCircleIcon,
  BuildingOfficeIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/solid';

interface Testimonio {
  id: string;
  nombre: string;
  cargo: string;
  empresa: string;
  testimonio: string;
  rating: number;
  avatar: string;
  color: string;
  gradiente: string;
  industria: string;
}

const testimonios: Testimonio[] = [
  {
    id: 'maria-gonzalez',
    nombre: 'María González',
    cargo: 'CEO',
    empresa: 'TechStart Solutions',
    testimonio: 'Quarkl Cloud transformó completamente nuestra presencia digital. Su enfoque innovador y atención al detalle superaron todas nuestras expectativas. El equipo demostró un profesionalismo excepcional.',
    rating: 5,
    avatar: '/testimonials/maria.jpg',
    color: 'neon-purple',
    gradiente: 'from-neon-purple to-pink-500',
    industria: 'Tecnología'
  },
  {
    id: 'carlos-rodriguez',
    nombre: 'Carlos Rodríguez',
    cargo: 'Director de Marketing',
    empresa: 'Fashion Forward',
    testimonio: 'La plataforma de ecommerce que desarrollaron aumentó nuestras ventas en un 300%. Su sistema de IA para recomendaciones es simplemente brillante. Altamente recomendados.',
    rating: 5,
    avatar: '/testimonials/carlos.jpg',
    color: 'electric-blue',
    gradiente: 'from-electric-blue to-neon-blue',
    industria: 'Retail'
  },
  {
    id: 'ana-martinez',
    nombre: 'Ana Martínez',
    cargo: 'Fundadora',
    empresa: 'HealthTech Innovations',
    testimonio: 'Su experiencia en desarrollo de aplicaciones médicas es impresionante. Crearon una solución que cumple con todos los estándares de seguridad y es increíblemente intuitiva.',
    rating: 5,
    avatar: '/testimonials/ana.jpg',
    color: 'neon-green',
    gradiente: 'from-green-400 to-neon-blue',
    industria: 'Salud'
  },
  {
    id: 'luis-fernandez',
    nombre: 'Luis Fernández',
    cargo: 'CTO',
    empresa: 'DataFlow Analytics',
    testimonio: 'El dashboard de IA que desarrollaron revolucionó nuestra forma de analizar datos. La visualización en tiempo real y los insights predictivos son excepcionales.',
    rating: 5,
    avatar: '/testimonials/luis.jpg',
    color: 'electric-cyan',
    gradiente: 'from-electric-cyan to-neon-purple',
    industria: 'Analytics'
  },
  {
    id: 'sofia-lopez',
    nombre: 'Sofía López',
    cargo: 'Directora Ejecutiva',
    empresa: 'StreamMedia Pro',
    testimonio: 'Nuestra plataforma de streaming maneja millones de usuarios gracias a la arquitectura escalable que diseñaron. Su expertise técnico es de clase mundial.',
    rating: 5,
    avatar: '/testimonials/sofia.jpg',
    color: 'neon-red',
    gradiente: 'from-red-500 to-neon-purple',
    industria: 'Media'
  },
  {
    id: 'diego-morales',
    nombre: 'Diego Morales',
    cargo: 'Product Manager',
    empresa: 'FinanceNext',
    testimonio: 'La aplicación móvil de criptomonedas que crearon es segura, rápida y elegante. Sus conocimientos en blockchain y seguridad biométrica son impresionantes.',
    rating: 5,
    avatar: '/testimonials/diego.jpg',
    color: 'neon-orange',
    gradiente: 'from-orange-500 to-neon-purple',
    industria: 'Fintech'
  }
];

// Componente 3D para avatar holográfico
function HolographicAvatar({ color, isActive }: { color: string; isActive: boolean }) {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
      <group ref={meshRef} scale={isActive ? 1.2 : 1}>
        {/* Avatar principal */}
        <Sphere args={[0.8]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={isActive ? 0.3 : 0.1}
            transparent
            opacity={0.8}
          />
        </Sphere>
        
        {/* Anillos orbitales */}
        <group ref={ringRef}>
          <Ring args={[1.2, 1.3, 32]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial 
              color={color} 
              emissive={color} 
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
            />
          </Ring>
          
          <Ring args={[1.5, 1.6, 32]} rotation={[0, Math.PI / 4, 0]}>
            <meshStandardMaterial 
              color={color} 
              emissive={color} 
              emissiveIntensity={0.3}
              transparent
              opacity={0.4}
            />
          </Ring>
        </group>
        
        {/* Partículas flotantes */}
        {[...Array(8)].map((_, i) => (
          <Sphere key={i} args={[0.05]} position={[
            Math.cos((i * Math.PI * 2) / 8) * 2,
            Math.sin((i * Math.PI * 2) / 8) * 2,
            Math.sin(i) * 0.5
          ]}>
            <meshStandardMaterial 
              color={color} 
              emissive={color} 
              emissiveIntensity={0.8}
            />
          </Sphere>
        ))}
      </group>
    </Float>
  );
}

// Componente de tarjeta de testimonio
function TestimonialCard({ testimonio, isActive, index }: { testimonio: Testimonio; isActive: boolean; index: number }) {
  return (
    <motion.div
      className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
        isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0'
      }`}
      initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
      animate={isActive ? { 
        opacity: 1, 
        scale: 1, 
        rotateY: 0,
        transition: { delay: 0.2, duration: 0.8, ease: "easeOut" }
      } : {
        opacity: 0,
        scale: 0.8,
        rotateY: 90,
        transition: { duration: 0.5 }
      }}
    >
      <div className="max-w-4xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Avatar 3D */}
          <div className="relative h-80">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={0.3} />
              <pointLight position={[5, 5, 5]} intensity={1} color={testimonio.color} />
              <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8b5cf6" />
              
              <HolographicAvatar color={testimonio.color} isActive={isActive} />
            </Canvas>
            
            {/* Información del cliente */}
            <motion.div 
              className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.5 }}
            >
              <div className={`inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r ${testimonio.gradiente} rounded-full mb-2`}>
                <BuildingOfficeIcon className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">
                  {testimonio.industria}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Contenido del testimonio */}
          <div className="space-y-6">
            {/* Quote icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ delay: 0.3 }}
            >
              <ChatBubbleOvalLeftIcon className={`w-12 h-12 text-${testimonio.color} opacity-60`} />
            </motion.div>

            {/* Testimonio */}
            <motion.blockquote 
              className="text-xl lg:text-2xl text-white/90 leading-relaxed font-light italic"
              initial={{ opacity: 0, x: -30 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              "{testimonio.testimonio}"
            </motion.blockquote>

            {/* Rating */}
            <motion.div 
              className="flex items-center space-x-1"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.6 }}
            >
              {[...Array(testimonio.rating)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, rotate: -180 }}
                  animate={isActive ? { opacity: 1, rotate: 0 } : { opacity: 0, rotate: -180 }}
                  transition={{ delay: 0.7 + (i * 0.1) }}
                >
                  <StarIcon className={`w-6 h-6 text-${testimonio.color}`} />
                </motion.div>
              ))}
            </motion.div>

            {/* Información del cliente */}
            <motion.div 
              className="pt-4 border-t border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8 }}
            >
              <h4 className="text-xl font-bold text-white mb-1">
                {testimonio.nombre}
              </h4>
              <p className="text-white/70">
                {testimonio.cargo} en {testimonio.empresa}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Testimonios() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonios.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonios.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonios.length) % testimonios.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section 
      ref={ref}
      id="testimonios"
      className="relative w-full max-h-screen overflow-y-auto bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700"
    >
      {/* Fondo con patrón hexagonal */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="hexagon" x="0" y="0" width="10" height="8.66" patternUnits="userSpaceOnUse">
              <polygon points="5,0 8.66,2.5 8.66,6.16 5,8.66 1.34,6.16 1.34,2.5" 
                       fill="none" stroke="#00ffff" strokeWidth="0.2" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#hexagon)" />
        </svg>
      </div>

      {/* Efectos de luz dinámicos */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.1, 0.2]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      {/* Encabezado */}
      <div className="relative z-10 text-center py-8">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-electric-blue via-neon-blue to-electric-cyan bg-clip-text text-transparent mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Lo Que Dicen Nuestros Clientes
        </motion.h2>
        
        <motion.div
          className="w-32 h-1 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full mx-auto mb-6"
          initial={{ width: 0 }}
          animate={isInView ? { width: 128 } : {}}
          transition={{ delay: 0.5, duration: 1 }}
        />
        
        <motion.p 
          className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Testimonios reales de clientes que confiaron en nosotros
        </motion.p>
      </div>

      {/* Carrusel de testimonios */}
      <div className="relative h-[calc(100vh-280px)] max-h-[500px]">
        {/* Botones de navegación */}
        <motion.button
          className="absolute left-8 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-dark-800/80 backdrop-blur-sm border border-white/20 rounded-full text-white hover:border-electric-blue/50 hover:bg-electric-blue/10 transition-all duration-300"
          onClick={prevTestimonial}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeftIcon className="w-6 h-6" />
        </motion.button>

        <motion.button
          className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-dark-800/80 backdrop-blur-sm border border-white/20 rounded-full text-white hover:border-electric-blue/50 hover:bg-electric-blue/10 transition-all duration-300"
          onClick={nextTestimonial}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRightIcon className="w-6 h-6" />
        </motion.button>

        {/* Contenedor de testimonios */}
        <div className="relative w-full h-full">
          <AnimatePresence mode="wait">
            {testimonios.map((testimonio, index) => (
              <TestimonialCard
                key={testimonio.id}
                testimonio={testimonio}
                isActive={index === currentIndex}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Indicadores circulares */}
      <div className="relative z-10 flex justify-center items-center space-x-4 pb-8">
        {testimonios.map((testimonio, index) => (
          <motion.button
            key={testimonio.id}
            className={`relative w-4 h-4 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? `bg-${testimonio.color} shadow-glow` 
                : 'bg-white/30 hover:bg-white/50'
            }`}
            onClick={() => goToTestimonial(index)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          >
            {index === currentIndex && (
              <motion.div
                className={`absolute inset-0 rounded-full bg-${testimonio.color}`}
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Indicador de auto-play */}
      <div className="absolute bottom-4 right-4 z-20">
        <motion.button
          className={`p-2 rounded-full border transition-all duration-300 ${
            isAutoPlaying 
              ? 'bg-electric-blue/20 border-electric-blue/50 text-electric-blue' 
              : 'bg-white/10 border-white/20 text-white/60'
          }`}
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isAutoPlaying ? (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </motion.button>
      </div>
    </section>
  );
}