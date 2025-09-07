'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { 
  GlobeAltIcon, 
  DevicePhoneMobileIcon, 
  ShoppingCartIcon, 
  CpuChipIcon, 
  CloudIcon, 
  PlayIcon 
} from '@heroicons/react/24/outline';

interface Servicio {
  id: string;
  titulo: string;
  descripcion: string;
  caracteristicas: string[];
  icono: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
  gradiente: string;
}

// Componente de partículas para servicios
function ServiceParticles({ color }: { color: string }) {
  const [particles, setParticles] = useState<Array<{id: number, x: string, y: string, delay: number}>>([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100 + '%',
      y: Math.random() * 100 + '%',
      delay: i * 0.1
    }));
    setParticles(generatedParticles);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute w-1 h-1 bg-${color} rounded-full`}
          initial={{ 
            x: particle.x, 
            y: particle.y,
            opacity: 0
          }}
          animate={{
            y: [null, '-20px'],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 2,
            delay: particle.delay,
            repeat: Infinity
          }}
        />
      ))}
    </div>
  );
}

const servicios: Servicio[] = [
  {
    id: 'web',
    titulo: 'Desarrollo Web',
    descripcion: 'Sitios web modernos, responsivos y optimizados para SEO con las últimas tecnologías.',
    caracteristicas: ['React/Next.js', 'Responsive Design', 'SEO Optimizado', 'Performance'],
    icono: GlobeAltIcon,
    color: 'neon-blue',
    gradiente: 'from-neon-blue to-electric-blue'
  },
  {
    id: 'mobile',
    titulo: 'Apps Móviles',
    descripcion: 'Aplicaciones nativas y multiplataforma para Android e iOS con UX excepcional.',
    caracteristicas: ['React Native', 'Flutter', 'UI/UX Design', 'App Store Deploy'],
    icono: DevicePhoneMobileIcon,
    color: 'neon-purple',
    gradiente: 'from-neon-purple to-purple-600'
  },
  {
    id: 'ecommerce',
    titulo: 'Ecommerce',
    descripcion: 'Plataformas de comercio electrónico seguras, escalables y con pasarelas de pago.',
    caracteristicas: ['Shopify/WooCommerce', 'Pagos Seguros', 'Inventario', 'Analytics'],
    icono: ShoppingCartIcon,
    color: 'electric-blue',
    gradiente: 'from-electric-blue to-neon-blue'
  },
  {
    id: 'ai',
    titulo: 'Inteligencia Artificial',
    descripcion: 'Soluciones de IA personalizadas para automatizar y optimizar procesos de negocio.',
    caracteristicas: ['Machine Learning', 'Chatbots', 'Análisis Predictivo', 'Automatización'],
    icono: CpuChipIcon,
    color: 'neon-green',
    gradiente: 'from-green-400 to-neon-blue'
  },
  {
    id: 'cloud',
    titulo: 'Soluciones Cloud',
    descripcion: 'Migración a la nube, DevOps y automatización de infraestructura escalable.',
    caracteristicas: ['AWS/Azure', 'DevOps', 'Microservicios', 'Escalabilidad'],
    icono: CloudIcon,
    color: 'purple-500',
    gradiente: 'from-purple-500 to-neon-purple'
  },
  {
    id: 'streaming',
    titulo: 'Streaming Digital',
    descripcion: 'Plataformas de streaming personalizadas con CDN global y alta disponibilidad.',
    caracteristicas: ['Video Streaming', 'CDN Global', 'Live Broadcasting', 'Analytics'],
    icono: PlayIcon,
    color: 'pink-500',
    gradiente: 'from-pink-500 to-neon-purple'
  }
];

interface ServiceCardProps {
  servicio: Servicio;
  index: number;
  isInView: boolean;
}

function ServiceCard({ servicio, index, isInView }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = servicio.icono;

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
      style={{ perspective: '1000px' }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        className="relative bg-dark-800/50 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 h-full overflow-hidden cursor-pointer"
        whileHover={{ 
          scale: 1.05, 
          rotateY: 5, 
          rotateX: 5,
          z: 50
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Efecto de brillo de fondo */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${servicio.gradiente} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
          animate={isHovered ? { opacity: 0.1 } : { opacity: 0 }}
        />

        {/* Borde brillante */}
        <motion.div
          className={`absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-br ${servicio.gradiente} opacity-0 group-hover:opacity-50`}
          style={{
            background: `linear-gradient(135deg, transparent, transparent), linear-gradient(135deg, var(--${servicio.color}), transparent)`,
            backgroundClip: 'padding-box, border-box',
            backgroundOrigin: 'padding-box, border-box'
          }}
          animate={isHovered ? { opacity: 0.5 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Partículas flotantes */}
        {isHovered && <ServiceParticles color={servicio.color} />}

        {/* Contenido de la tarjeta */}
        <div className="relative z-10">
          {/* Icono */}
          <motion.div
            className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br ${servicio.gradiente} p-2 sm:p-3 mb-3 sm:mb-4 shadow-lg`}
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <IconComponent className="w-full h-full text-white" />
          </motion.div>

          {/* Título */}
          <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
            {servicio.titulo}
          </h3>

          {/* Descripción */}
          <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 group-hover:text-white/90 transition-colors duration-300">
            {servicio.descripcion}
          </p>

          {/* Características */}
          <div className="space-y-2">
            <h4 className="text-white/80 text-xs font-semibold uppercase tracking-wide mb-1 sm:mb-2">
              Tecnologías:
            </h4>
            <div className="flex flex-wrap gap-1 sm:gap-2">
              {servicio.caracteristicas.map((caracteristica, i) => (
                <motion.span
                  key={i}
                  className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/10 text-white/80 text-xs rounded-full border border-white/20 group-hover:border-white/40 group-hover:bg-white/20 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: (index * 0.2) + (i * 0.1) + 0.5 }}
                >
                  {caracteristica}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Botón de acción */}
          <motion.button
            className={`mt-4 sm:mt-6 w-full py-2 px-4 bg-gradient-to-r ${servicio.gradiente} text-white font-medium text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-lg hover:shadow-${servicio.color}/25`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Más información
          </motion.button>
        </div>

        {/* Efecto de luz en las esquinas */}
        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-${servicio.color}/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        <div className={`absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-${servicio.color}/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      </motion.div>
    </motion.div>
  );
}

export function Servicios() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref}
      id="servicios"
      className="relative w-full min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 flex items-center py-8 sm:py-0"
    >
      {/* Fondo con patrón hexagonal */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="hexagon" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <polygon points="5,1 8.66,3 8.66,7 5,9 1.34,7 1.34,3" stroke="#00ffff" strokeWidth="0.2" fill="none" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#hexagon)" />
        </svg>
      </div>

      {/* Efectos de luz de fondo */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-8 w-full">
        {/* Encabezado */}
        <motion.div
          className="text-center mb-8 sm:mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-neon-blue via-electric-blue to-neon-purple bg-clip-text text-transparent mb-3 sm:mb-4"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              backgroundSize: '200% 200%'
            }}
          >
            Nuestros Servicios
          </motion.h2>
          
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full mx-auto mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: 128 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
          />
          
          <motion.p 
            className="text-sm sm:text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Transformamos ideas en soluciones digitales innovadoras con tecnología de vanguardia
          </motion.p>
        </motion.div>

        {/* Grid de servicios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {servicios.map((servicio, index) => (
            <ServiceCard
              key={servicio.id}
              servicio={servicio}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          className="text-center mt-8 sm:mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.button
            className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full text-white font-semibold text-base sm:text-lg overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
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
            
            <span className="relative z-10">¿Tienes un proyecto en mente?</span>
            
            {/* Efecto glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}