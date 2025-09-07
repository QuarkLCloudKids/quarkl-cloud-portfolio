'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface AboutSectionProps {
  isActive: boolean;
}

// Componente de partículas de fondo
function BackgroundParticles() {
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, duration: number, delay: number}>>([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: Math.random() * 4 + 2,
      delay: Math.random() * 3
    }));
    setParticles(generatedParticles);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-electric-blue/30 rounded-full"
          style={{
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}

// Componente 3D de nube digital
function DigitalCloud() {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
    
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.005;
    }
  });

  // Crear partículas para efecto de datos
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 500;
  const positions = new Float32Array(particlesCount * 3);
  
  for (let i = 0; i < particlesCount * 3; i += 3) {
    const radius = Math.random() * 3 + 1;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    
    positions[i] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i + 2] = radius * Math.cos(phi);
  }
  
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  return (
    <group>
      {/* Esfera principal de la nube */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
        <Sphere ref={meshRef} args={[2, 64, 64]}>
          <MeshDistortMaterial
            color="#00f5ff"
            attach="material"
            distort={0.3}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            emissive="#001a1a"
            transparent
            opacity={0.7}
          />
        </Sphere>
      </Float>
      
      {/* Partículas de datos */}
      <points ref={particlesRef}>
        <bufferGeometry attach="geometry" {...particlesGeometry} />
        <pointsMaterial 
          attach="material" 
          color="#8b5cf6" 
          size={0.05} 
          transparent 
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
      
      {/* Anillos orbitales */}
      {[...Array(3)].map((_, i) => (
        <mesh key={i} rotation={[Math.PI / 4, 0, i * Math.PI / 3]}>
          <torusGeometry args={[3 + i * 0.5, 0.05, 16, 100]} />
          <meshBasicMaterial 
            color={i % 2 === 0 ? "#00f5ff" : "#8b5cf6"} 
            transparent 
            opacity={0.6 - i * 0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// Hook para efecto typewriter
function useTypewriter(text: string, speed: number = 50, startDelay: number = 0) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!text) return;
    
    const timer = setTimeout(() => {
      let i = 0;
      const typeTimer = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          i++;
        } else {
          setIsComplete(true);
          clearInterval(typeTimer);
        }
      }, speed);
      
      return () => clearInterval(typeTimer);
    }, startDelay);
    
    return () => clearTimeout(timer);
  }, [text, speed, startDelay]);

  return { displayText, isComplete };
}

// Componente de texto animado
function AnimatedText({ children, delay = 0 }: { children: string; delay?: number }) {
  const { displayText, isComplete } = useTypewriter(children, 30, delay);
  
  return (
    <span className="relative">
      {displayText}
      {!isComplete && (
        <motion.span
          className="inline-block w-0.5 h-6 bg-electric-blue ml-1"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      )}
    </span>
  );
}

export function AboutSection({ isActive }: AboutSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();
  
  useEffect(() => {
    if (isActive && isInView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 1, ease: "easeOut" }
      });
    }
  }, [isActive, isInView, controls]);

  const companyInfo = {
    mission: "Proporcionar soluciones tecnológicas innovadoras que transformen ideas en realidades digitales, con un enfoque en calidad, accesibilidad y escalabilidad.",
    vision: "Ser líderes en Latinoamérica en desarrollo de software, expandiendo nuestras soluciones a nivel global y ayudando a construir un futuro digital para todos.",
    values: ["Innovación", "Transparencia", "Confianza", "Creatividad", "Compromiso"]
  };

  return (
    <div ref={ref} className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Fondo con efectos */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-bl from-dark-200 via-dark-300 to-dark-100" />
        
        {/* Líneas de código flotantes */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-electric-blue font-mono text-xs"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-50, -200],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            >
              {['function()', 'const data =', 'return {', '};', 'async/await', 'Promise.resolve()'][Math.floor(Math.random() * 6)]}
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Contenido principal */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Contenido de texto */}
        <motion.div 
          className="space-y-12"
          initial={{ opacity: 0, x: -50 }}
          animate={controls}
        >
          {/* Título */}
          <div className="space-y-4">
            <motion.h2 
              className="text-5xl md:text-6xl font-bold text-white font-poppins"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 30 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Sobre
              <span className="text-electric-blue"> Nosotros</span>
            </motion.h2>
            
            <motion.div 
              className="w-24 h-1 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full"
              initial={{ width: 0 }}
              animate={{ width: isActive ? 96 : 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
          
          {/* Historia */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold text-electric-cyan font-montserrat">
              Nuestra Historia
            </h3>
            <p className="text-lg text-white/80 leading-relaxed font-inter">
              {isActive && (
                <AnimatedText delay={600}>
                  Quarkl Cloud nació de la visión de transformar el panorama digital latinoamericano. 
                  Fundada por un equipo de desarrolladores apasionados, hemos crecido hasta convertirnos 
                  en una empresa líder en soluciones tecnológicas innovadoras.
                </AnimatedText>
              )}
            </p>
          </motion.div>
          
          {/* Misión */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-neon-purple font-montserrat">
              Misión
            </h3>
            <p className="text-white/80 leading-relaxed font-inter">
              {isActive && (
                <AnimatedText delay={1200}>
                  {companyInfo.mission}
                </AnimatedText>
              )}
            </p>
          </motion.div>
          
          {/* Visión */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <h3 className="text-xl font-semibold text-electric-blue font-montserrat">
              Visión
            </h3>
            <p className="text-white/80 leading-relaxed font-inter">
              {isActive && (
                <AnimatedText delay={1800}>
                  {companyInfo.vision}
                </AnimatedText>
              )}
            </p>
          </motion.div>
          
          {/* Valores */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <h3 className="text-xl font-semibold text-electric-cyan font-montserrat">
              Nuestros Valores
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {companyInfo.values.map((value, index) => (
                <motion.div
                  key={value}
                  className="group relative p-4 bg-gradient-to-br from-dark-100/50 to-dark-300/50 rounded-lg border border-electric-blue/20 hover:border-electric-blue/50 transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: isActive ? 1 : 0, 
                    scale: isActive ? 1 : 0.8 
                  }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 2.4 + index * 0.1 
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-center">
                    <div className="w-2 h-2 bg-electric-blue rounded-full mx-auto mb-2 group-hover:shadow-glow transition-all duration-300" />
                    <span className="text-white/90 font-medium text-sm">
                      {value}
                    </span>
                  </div>
                  
                  {/* Efecto de brillo */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
        
        {/* Escena 3D */}
        <motion.div 
          className="h-[700px] w-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: isActive ? 1 : 0, 
            scale: isActive ? 1 : 0.8 
          }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
            <ambientLight intensity={0.3} />
            <pointLight position={[5, 5, 5]} intensity={1} color="#00f5ff" />
            <pointLight position={[-5, -5, -5]} intensity={0.8} color="#8b5cf6" />
            <spotLight 
              position={[0, 10, 0]} 
              angle={0.3} 
              penumbra={1} 
              intensity={1} 
              color="#00f5ff"
            />
            
            <DigitalCloud />
            
            <Environment preset="night" />
          </Canvas>
        </motion.div>
      </div>
      
      {/* Efectos de partículas de fondo */}
      <BackgroundParticles />
    </div>
  );
}