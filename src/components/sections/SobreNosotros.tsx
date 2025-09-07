'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

// Componente 3D de nube digital
function DigitalCloud() {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useEffect(() => {
    if (particlesRef.current) {
      const positions = new Float32Array(200 * 3);
      for (let i = 0; i < 200; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      particlesRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    }
  }, []);

  return (
    <group>
      {/* Nube principal */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={meshRef} position={[0, 0, 0]}>
          <sphereGeometry args={[2, 32, 32]} />
          <meshStandardMaterial
            color="#00ffff"
            transparent
            opacity={0.3}
            wireframe
          />
        </mesh>
      </Float>

      {/* Partículas flotantes */}
      <points ref={particlesRef}>
        <bufferGeometry />
        <pointsMaterial
          color="#8a2be2"
          size={0.05}
          transparent
          opacity={0.8}
        />
      </points>

      {/* Anillos orbitales */}
      {[1.5, 2.5, 3.5].map((radius, index) => (
        <Float key={index} speed={0.5 + index * 0.2} rotationIntensity={0.3}>
          <mesh rotation={[Math.PI / 2, 0, index * Math.PI / 3]}>
            <torusGeometry args={[radius, 0.02, 8, 32]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? "#00ffff" : "#8a2be2"}
              transparent
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}

      {/* Texto 3D "CLOUD" - Temporalmente deshabilitado para evitar error de fuente */}
      {/* <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        <Center>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.5}
            height={0.1}
            position={[0, -1, 0]}
          >
            CLOUD
            <meshStandardMaterial
              color="#ffffff"
              transparent
              opacity={0.9}
            />
          </Text3D>
        </Center>
      </Float> */}
    </group>
  );
}

// Hook para efecto typewriter
function useTypewriter(text: string, speed: number = 50) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed, isVisible]);

  const startTyping = () => {
    setIsVisible(true);
    setDisplayText('');
    setCurrentIndex(0);
  };

  return { displayText, startTyping, isComplete: currentIndex >= text.length };
}

export function SobreNosotros() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const misionText = "Proporcionar soluciones tecnológicas innovadoras que transformen ideas en realidades digitales, con un enfoque en calidad, accesibilidad y escalabilidad.";
  const visionText = "Ser líderes en Latinoamérica en desarrollo de software, expandiendo nuestras soluciones a nivel global y ayudando a construir un futuro digital para todos.";
  const descripcionText = "Quarkl Cloud es una empresa especializada en soluciones digitales a la medida, enfocada en crear software, aplicaciones y páginas web con diseños modernos, seguros y eficientes. Nuestro objetivo es ayudar a las marcas y emprendedores a potenciar su presencia en el mundo digital.";

  const mision = useTypewriter(misionText, 30);
  const vision = useTypewriter(visionText, 30);
  const descripcion = useTypewriter(descripcionText, 25);

  useEffect(() => {
    if (isInView) {
      setTimeout(() => descripcion.startTyping(), 500);
      setTimeout(() => mision.startTyping(), 2000);
      setTimeout(() => vision.startTyping(), 4000);
    }
  }, [isInView, descripcion, mision, vision]);

  const valores = [
    { nombre: "Innovación", icono: "💡", descripcion: "Buscamos constantemente nuevas formas de resolver problemas" },
    { nombre: "Transparencia", icono: "🔍", descripcion: "Comunicación clara y honesta en cada proyecto" },
    { nombre: "Confianza", icono: "🤝", descripcion: "Construimos relaciones duraderas con nuestros clientes" },
    { nombre: "Creatividad", icono: "🎨", descripcion: "Diseños únicos que destacan en el mercado digital" },
    { nombre: "Compromiso", icono: "⚡", descripcion: "Dedicación total para superar las expectativas" }
  ];

  return (
    <section 
      ref={ref}
      id="sobre-nosotros"
      className="relative w-full min-h-screen bg-gradient-to-br from-dark-800 via-dark-700 to-dark-900 flex items-center justify-center py-8 sm:py-0"
    >
      {/* Fondo con patrón de circuitos */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="circuit" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M0 10h20M10 0v20M5 5h10v10H5z" stroke="#00ffff" strokeWidth="0.5" fill="none" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#circuit)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
        {/* Contenido de texto */}
        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Título */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-3 sm:mb-4">
              Sobre Nosotros
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full" />
          </motion.div>

          {/* Descripción con typewriter */}
          <motion.div
            className="space-y-3 sm:space-y-4 lg:space-y-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="bg-dark-800/50 backdrop-blur-sm border border-neon-blue/20 rounded-xl p-4 sm:p-6 min-h-[100px] sm:min-h-[120px]">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">¿Quiénes Somos?</h3>
              <div className="min-h-[60px] sm:h-16 overflow-hidden">
                <p className="text-white/80 leading-relaxed font-mono text-xs sm:text-sm">
                  {descripcion.displayText}
                  <motion.span
                    className="inline-block w-2 h-4 bg-neon-blue ml-1"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </p>
              </div>
            </div>

            <div className="bg-dark-800/50 backdrop-blur-sm border border-neon-purple/20 rounded-xl p-4 sm:p-6 min-h-[100px] sm:min-h-[120px]">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">Nuestra Misión</h3>
              <div className="min-h-[60px] sm:h-16 overflow-hidden">
                <p className="text-white/80 leading-relaxed font-mono text-xs sm:text-sm">
                  {mision.displayText}
                  {!mision.isComplete && (
                    <motion.span
                      className="inline-block w-2 h-4 bg-neon-purple ml-1"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </p>
              </div>
            </div>

            <div className="bg-dark-800/50 backdrop-blur-sm border border-electric-blue/20 rounded-xl p-4 sm:p-6 min-h-[100px] sm:min-h-[120px]">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">Nuestra Visión</h3>
              <div className="min-h-[60px] sm:h-16 overflow-hidden">
                <p className="text-white/80 leading-relaxed font-mono text-xs sm:text-sm">
                  {vision.displayText}
                  {!vision.isComplete && (
                    <motion.span
                      className="inline-block w-2 h-4 bg-electric-blue ml-1"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Valores */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4">Nuestros Valores</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2 sm:gap-3">
              {valores.map((valor, index) => (
                <motion.div
                  key={valor.nombre}
                  className="group relative bg-dark-800/30 backdrop-blur-sm border border-white/10 rounded-lg p-2 sm:p-3 hover:border-neon-blue/50 transition-all duration-300 cursor-pointer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="text-xl sm:text-2xl mb-1 sm:mb-2">{valor.icono}</div>
                  <h4 className="text-white font-medium text-xs sm:text-sm">{valor.nombre}</h4>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-dark-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-10">
                    {valor.descripcion}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Animación 3D */}
        <motion.div
          className="h-64 sm:h-80 lg:h-96 xl:h-full order-first lg:order-last"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={0.3} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8a2be2" />
            <DigitalCloud />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
        </motion.div>
      </div>

      {/* Efectos de luz ambiental */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl" />
    </section>
  );
}