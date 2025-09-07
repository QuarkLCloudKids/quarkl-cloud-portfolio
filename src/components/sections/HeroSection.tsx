'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

interface HeroSectionProps {
  isActive: boolean;
}

// Componente 3D del logo animado
function AnimatedLogo() {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
    
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.002;
      particlesRef.current.rotation.x += 0.001;
    }
  });

  // Crear partículas para el efecto de nube
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 1000;
  const positions = new Float32Array(particlesCount * 3);
  
  for (let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 10;
  }
  
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  return (
    <group>
      {/* Partículas de fondo */}
      <points ref={particlesRef}>
        <bufferGeometry attach="geometry" {...particlesGeometry} />
        <pointsMaterial 
          attach="material" 
          color="#00f5ff" 
          size={0.02} 
          transparent 
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>
      
      {/* Logo principal */}
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
        <group ref={meshRef}>
          {/* Texto Quarkl */}
          <Text
            position={[-1.5, 0.3, 0]}
            fontSize={1.2}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            font="/fonts/Poppins-Bold.woff"
          >
            Quarkl
          </Text>
          
          {/* Texto Cloud */}
          <Text
            position={[1.5, -0.3, 0]}
            fontSize={0.8}
            color="#00f5ff"
            anchorX="center"
            anchorY="middle"
            font="/fonts/Poppins-Light.woff"
          >
            Cloud
          </Text>
          
          {/* Elemento 3D decorativo */}
          <mesh position={[0, 0, -0.5]}>
            <torusGeometry args={[2, 0.1, 16, 100]} />
            <meshStandardMaterial 
              color="#00f5ff" 
              emissive="#00f5ff" 
              emissiveIntensity={0.2}
              transparent
              opacity={0.7}
            />
          </mesh>
          
          {/* Anillos orbitales */}
          {[...Array(3)].map((_, i) => (
            <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
              <ringGeometry args={[2.5 + i * 0.5, 2.6 + i * 0.5, 32]} />
              <meshBasicMaterial 
                color="#8b5cf6" 
                transparent 
                opacity={0.3 - i * 0.1}
                side={THREE.DoubleSide}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

// Componente de partículas flotantes 2D
function FloatingParticles() {
  const [particles, setParticles] = useState<Array<{id: number, left: string, top: string, x: number, duration: number, delay: number}>>([]);
  const [lines, setLines] = useState<Array<{id: number, width: string, left: string, top: string, rotation: string, duration: number, delay: number}>>([]);

  useEffect(() => {
    // Generar partículas solo en el cliente
    const generatedParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      x: Math.random() * 50 - 25,
      duration: Math.random() * 8 + 5,
      delay: Math.random() * 5
    }));
    setParticles(generatedParticles);

    // Generar líneas solo en el cliente
    const generatedLines = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      width: `${Math.random() * 300 + 100}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      rotation: `rotate(${Math.random() * 360}deg)`,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 3
    }));
    setLines(generatedLines);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-electric-cyan rounded-full"
          style={{
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [-20, -100, -20],
            x: [0, particle.x, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Líneas de luz en movimiento */}
      {lines.map((line) => (
        <motion.div
          key={line.id}
          className="absolute h-px bg-gradient-to-r from-transparent via-electric-blue to-transparent"
          style={{
            width: line.width,
            left: line.left,
            top: line.top,
            transform: line.rotation,
          }}
          animate={{
            opacity: [0, 1, 0],
            scaleX: [0, 1, 0],
          }}
          transition={{
            duration: line.duration,
            repeat: Infinity,
            delay: line.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

export function HeroSection({ isActive }: HeroSectionProps) {
  const controls = useAnimation();
  const titleControls = useAnimation();
  
  useEffect(() => {
    if (isActive) {
      controls.start({
        opacity: 1,
        scale: 1,
        transition: { duration: 1, ease: "easeOut" }
      });
      
      titleControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 1.2, delay: 0.5, ease: "easeOut" }
      });
    }
  }, [isActive, controls, titleControls]);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Fondo con gradiente dinámico */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-100 via-dark-200 to-dark-300" />
        <motion.div 
          className="absolute inset-0 bg-gradient-radial from-electric-blue/10 via-transparent to-transparent"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* Partículas flotantes */}
      <FloatingParticles />
      
      {/* Contenido principal */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Texto principal */}
        <motion.div 
          className="text-center lg:text-left space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={titleControls}
        >
          {/* Logo texto */}
          <div className="space-y-4">
            <motion.h1 
              className="text-6xl md:text-8xl font-bold text-white font-poppins"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Quarkl
              <motion.span 
                className="text-electric-blue"
                animate={{
                  textShadow: [
                    "0 0 10px #00f5ff",
                    "0 0 20px #00f5ff",
                    "0 0 10px #00f5ff"
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Cloud
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-electric-cyan font-light font-montserrat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              &ldquo;Innovamos el futuro digital contigo&rdquo;
            </motion.p>
          </div>
          
          {/* Descripción */}
          <motion.p 
            className="text-lg text-white/80 leading-relaxed max-w-2xl font-inter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Somos una empresa especializada en soluciones digitales a la medida, 
            enfocada en crear software, aplicaciones y páginas web con diseños 
            modernos, seguros y eficientes.
          </motion.p>
          
          {/* Botón de acción */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.button
              className="group relative px-12 py-4 bg-gradient-to-r from-electric-blue via-neon-purple to-electric-cyan rounded-full text-white font-semibold text-lg overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Efecto de brillo animado */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "100%"]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <span className="relative z-10">Explorar</span>
              
              {/* Sombra de brillo */}
              <div className="absolute inset-0 rounded-full shadow-glow group-hover:shadow-neon transition-all duration-300" />
            </motion.button>
          </motion.div>
        </motion.div>
        
        {/* Escena 3D del logo */}
        <motion.div 
          className="h-[600px] w-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={controls}
        >
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#00f5ff" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
            
            <AnimatedLogo />
            
            <Environment preset="night" />
            <OrbitControls 
              enableZoom={false} 
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.5}
            />
          </Canvas>
        </motion.div>
      </div>
      
      {/* Efecto de escaneo */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-electric-blue to-transparent"
          animate={{
            y: ["0%", "100%"],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </div>
  );
}