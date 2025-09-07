'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Box, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { 
  EyeIcon, 
  CodeBracketIcon, 
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  ShoppingCartIcon,
  CpuChipIcon
} from '@heroicons/react/24/outline';

interface Proyecto {
  id: string;
  titulo: string;
  cliente: string;
  descripcion: string;
  tecnologias: string[];
  categoria: 'web' | 'mobile' | 'ecommerce' | 'ai';
  imagen: string;
  color: string;
  gradiente: string;
}

const proyectos: Proyecto[] = [
  {
    id: 'ecommerce-fashion',
    titulo: 'Fashion Store Pro',
    cliente: 'StyleHub',
    descripcion: 'Plataforma de ecommerce moderna con IA para recomendaciones personalizadas y realidad aumentada para prueba virtual de ropa.',
    tecnologias: ['Next.js', 'Stripe', 'TensorFlow', 'AR.js'],
    categoria: 'ecommerce',
    imagen: '/projects/fashion-store.jpg',
    color: 'neon-purple',
    gradiente: 'from-neon-purple to-pink-500'
  },
  {
    id: 'fintech-app',
    titulo: 'CryptoWallet Mobile',
    cliente: 'FinanceNext',
    descripcion: 'Aplicación móvil para gestión de criptomonedas con trading en tiempo real, análisis predictivo y seguridad biométrica.',
    tecnologias: ['React Native', 'Blockchain', 'Biometrics', 'WebSocket'],
    categoria: 'mobile',
    imagen: '/projects/crypto-wallet.jpg',
    color: 'electric-blue',
    gradiente: 'from-electric-blue to-neon-blue'
  },
  {
    id: 'healthcare-platform',
    titulo: 'MedConnect Platform',
    cliente: 'HealthTech Solutions',
    descripcion: 'Plataforma web para telemedicina con IA para diagnóstico asistido, historial médico digital y videoconsultas HD.',
    tecnologias: ['React', 'WebRTC', 'TensorFlow', 'HIPAA'],
    categoria: 'web',
    imagen: '/projects/medconnect.jpg',
    color: 'neon-green',
    gradiente: 'from-green-400 to-neon-blue'
  },
  {
    id: 'ai-analytics',
    titulo: 'DataVision AI',
    cliente: 'Analytics Corp',
    descripcion: 'Sistema de inteligencia artificial para análisis predictivo de datos empresariales con visualizaciones interactivas en tiempo real.',
    tecnologias: ['Python', 'TensorFlow', 'D3.js', 'Apache Kafka'],
    categoria: 'ai',
    imagen: '/projects/datavision.jpg',
    color: 'electric-cyan',
    gradiente: 'from-electric-cyan to-neon-purple'
  },
  {
    id: 'streaming-platform',
    titulo: 'StreamMax Pro',
    cliente: 'MediaFlow',
    descripcion: 'Plataforma de streaming de video con CDN global, transmisión en vivo 4K y sistema de recomendaciones basado en ML.',
    tecnologias: ['Node.js', 'FFmpeg', 'AWS CloudFront', 'ML'],
    categoria: 'web',
    imagen: '/projects/streammax.jpg',
    color: 'neon-red',
    gradiente: 'from-red-500 to-neon-purple'
  },
  {
    id: 'iot-dashboard',
    titulo: 'SmartCity Dashboard',
    cliente: 'Urban Tech',
    descripcion: 'Dashboard IoT para gestión inteligente de ciudades con monitoreo en tiempo real de tráfico, energía y servicios públicos.',
    tecnologias: ['Vue.js', 'IoT', 'MQTT', 'Time Series DB'],
    categoria: 'web',
    imagen: '/projects/smartcity.jpg',
    color: 'neon-orange',
    gradiente: 'from-orange-500 to-neon-purple'
  }
];

// Componente 3D para mockup de dispositivo
function DeviceMockup({ categoria, color }: { categoria: string; color: string }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
      <group ref={meshRef}>
        {categoria === 'mobile' && (
          // Mockup de teléfono
          <group>
            <Box args={[1, 2, 0.1]} position={[0, 0, 0]}>
              <meshStandardMaterial color="#1a1a1a" />
            </Box>
            <Box args={[0.8, 1.6, 0.05]} position={[0, 0, 0.06]}>
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
            </Box>
            <Sphere args={[0.05]} position={[0, -0.9, 0.07]}>
              <meshStandardMaterial color="#ffffff" />
            </Sphere>
          </group>
        )}
        
        {categoria === 'web' && (
          // Mockup de laptop
          <group>
            <Box args={[2.5, 1.5, 0.05]} position={[0, 0.2, 0]}>
              <meshStandardMaterial color="#2a2a2a" />
            </Box>
            <Box args={[2.2, 1.2, 0.02]} position={[0, 0.2, 0.04]}>
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
            </Box>
            <Box args={[2.5, 0.1, 0.3]} position={[0, -0.65, -0.1]}>
              <meshStandardMaterial color="#1a1a1a" />
            </Box>
          </group>
        )}
        
        {categoria === 'ecommerce' && (
          // Mockup de tablet
          <group>
            <Box args={[1.5, 2, 0.08]} position={[0, 0, 0]}>
              <meshStandardMaterial color="#1a1a1a" />
            </Box>
            <Box args={[1.3, 1.7, 0.02]} position={[0, 0, 0.05]}>
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
            </Box>
          </group>
        )}
        
        {categoria === 'ai' && (
          // Mockup de servidor/cubo
          <group>
            <Box args={[1.2, 1.2, 1.2]} position={[0, 0, 0]}>
              <meshStandardMaterial color="#1a1a1a" wireframe />
            </Box>
            <Sphere args={[0.3]} position={[0, 0, 0]}>
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
            </Sphere>
            {[...Array(8)].map((_, i) => (
              <Sphere key={i} args={[0.05]} position={[
                Math.cos((i * Math.PI * 2) / 8) * 0.8,
                Math.sin((i * Math.PI * 2) / 8) * 0.8,
                0
              ]}>
                <meshStandardMaterial color={color} />
              </Sphere>
            ))}
          </group>
        )}
      </group>
    </Float>
  );
}

// Componente de tarjeta de proyecto
function ProjectCard({ proyecto, index, isInView }: { proyecto: Proyecto; index: number; isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const iconMap = {
    web: GlobeAltIcon,
    mobile: DevicePhoneMobileIcon,
    ecommerce: ShoppingCartIcon,
    ai: CpuChipIcon
  };
  
  const IconComponent = iconMap[proyecto.categoria];

  return (
    <motion.div
      className="group relative min-w-[400px] h-[500px] mx-4"
      initial={{ opacity: 0, x: 100, rotateY: -15 }}
      animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        className="relative w-full h-full bg-dark-800/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.02, rotateY: 5, z: 50 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Fondo con gradiente */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${proyecto.gradiente} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
          animate={isHovered ? { opacity: 0.1 } : { opacity: 0 }}
        />

        {/* Mockup 3D */}
        <div className="relative h-64 overflow-hidden">
          <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
            <ambientLight intensity={0.4} />
            <pointLight position={[5, 5, 5]} intensity={1} color={`#${proyecto.color.replace('neon-', '').replace('electric-', '')}`} />
            <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8b5cf6" />
            
            <DeviceMockup categoria={proyecto.categoria} color={proyecto.color} />
          </Canvas>
          
          {/* Overlay con información */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
          
          {/* Categoría */}
          <div className="absolute top-4 left-4">
            <div className={`flex items-center space-x-2 px-3 py-1 bg-gradient-to-r ${proyecto.gradiente} rounded-full`}>
              <IconComponent className="w-4 h-4 text-white" />
              <span className="text-white text-xs font-medium capitalize">
                {proyecto.categoria}
              </span>
            </div>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-6 space-y-4">
          {/* Cliente y título */}
          <div>
            <p className="text-white/60 text-sm font-medium mb-1">
              {proyecto.cliente}
            </p>
            <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
              {proyecto.titulo}
            </h3>
          </div>

          {/* Descripción */}
          <p className="text-white/70 text-sm leading-relaxed line-clamp-3 group-hover:text-white/90 transition-colors duration-300">
            {proyecto.descripcion}
          </p>

          {/* Tecnologías */}
          <div className="space-y-2">
            <h4 className="text-white/80 text-xs font-semibold uppercase tracking-wide">
              Stack Tecnológico:
            </h4>
            <div className="flex flex-wrap gap-2">
              {proyecto.tecnologias.map((tech, i) => (
                <motion.span
                  key={i}
                  className="px-2 py-1 bg-white/10 text-white/80 text-xs rounded-full border border-white/20 group-hover:border-white/40 group-hover:bg-white/20 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: (index * 0.2) + (i * 0.1) + 0.5 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex space-x-3 pt-2">
            <motion.button
              className={`flex-1 py-2 px-4 bg-gradient-to-r ${proyecto.gradiente} text-white font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-lg`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <EyeIcon className="w-4 h-4 inline mr-2" />
              Ver Demo
            </motion.button>
            
            <motion.button
              className="py-2 px-4 border border-white/20 text-white/80 font-medium rounded-lg opacity-0 group-hover:opacity-100 hover:border-white/40 hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <CodeBracketIcon className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Efectos de luz */}
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-${proyecto.color}/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        <div className={`absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-${proyecto.color}/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      </motion.div>
    </motion.div>
  );
}

export function Proyectos() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % proyectos.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + proyectos.length) % proyectos.length);
  };

  // Auto-rotate del carrusel
  useEffect(() => {
    const interval = setInterval(() => {
      nextProject();
    }, 5000); // Cambia cada 5 segundos
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      ref={ref}
      id="proyectos"
      className="relative w-full max-h-screen overflow-y-auto bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 flex flex-col justify-center items-center"
    >
      {/* Fondo con patrón de red */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" x="0" y="0" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M 5 0 L 0 0 0 5" fill="none" stroke="#00ffff" strokeWidth="0.2" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Efectos de luz */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />

      {/* Encabezado */}
      <div className="relative z-10 text-center mb-8">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-electric-blue via-neon-blue to-electric-cyan bg-clip-text text-transparent mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? {
            opacity: 1,
            y: 0,
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          } : {
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{
            duration: 0.8,
            backgroundPosition: {
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }
          }}
          style={{
            backgroundSize: '200% 200%'
          }}
        >
          Nuestros Proyectos
        </motion.h2>
        
        <motion.div
          className="w-32 h-1 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full mx-auto mb-4"
          initial={{ width: 0 }}
          animate={isInView ? { width: 128 } : {}}
          transition={{ delay: 0.5, duration: 1 }}
        />
        
        <motion.p 
          className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Descubre algunos de nuestros proyectos más innovadores y exitosos
        </motion.p>
      </div>

      {/* Galería horizontal */}
      <div className="flex items-center justify-center relative w-full max-w-6xl mx-auto">
        {/* Botón anterior */}
        <motion.button
          className="absolute left-4 z-20 p-4 bg-dark-800/90 backdrop-blur-sm border border-electric-blue/30 rounded-full text-white hover:border-electric-blue hover:bg-electric-blue/20 hover:shadow-lg hover:shadow-electric-blue/25 transition-all duration-300"
          onClick={prevProject}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>

        {/* Contenedor de proyectos */}
        <div className="flex items-center justify-center overflow-hidden px-20 w-full">
          <motion.div
            className="flex"
            animate={{ x: -currentIndex * 420 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {proyectos.map((proyecto, index) => (
              <ProjectCard
                key={proyecto.id}
                proyecto={proyecto}
                index={index}
                isInView={isInView}
              />
            ))}
          </motion.div>
        </div>

        {/* Botón siguiente */}
        <motion.button
          className="absolute right-4 z-20 p-4 bg-dark-800/90 backdrop-blur-sm border border-electric-blue/30 rounded-full text-white hover:border-electric-blue hover:bg-electric-blue/20 hover:shadow-lg hover:shadow-electric-blue/25 transition-all duration-300"
          onClick={nextProject}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>

      {/* Indicadores */}
      <div className="relative z-10 flex justify-center space-x-3 mt-8">
        {proyectos.map((_, index) => (
          <motion.button
            key={index}
            className={`w-4 h-4 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-electric-blue shadow-lg shadow-electric-blue/50' 
                : 'bg-white/30 hover:bg-white/50 hover:shadow-md'
            }`}
            onClick={() => setCurrentIndex(index)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </section>
  );
}