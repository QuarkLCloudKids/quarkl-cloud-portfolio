'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Ring } from '@react-three/drei';
import * as THREE from 'three';
import { 
  PaperAirplaneIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

// Componente 3D para efectos de fondo
function ContactBackground() {
  const groupRef = useRef<THREE.Group>(null);
  const spheresRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
    if (spheresRef.current) {
      spheresRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      spheresRef.current.rotation.z = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Esferas flotantes */}
      <group ref={spheresRef}>
        {[...Array(12)].map((_, i) => {
          const angle = (i * Math.PI * 2) / 12;
          const radius = 8 + Math.sin(i) * 2;
          return (
            <Float key={i} speed={1 + i * 0.1} rotationIntensity={0.2} floatIntensity={0.3}>
              <Sphere 
                args={[0.1 + Math.sin(i) * 0.05]} 
                position={[
                  Math.cos(angle) * radius,
                  Math.sin(angle) * radius,
                  Math.sin(i * 2) * 3
                ]}
              >
                <meshStandardMaterial 
                  color={i % 3 === 0 ? '#00ffff' : i % 3 === 1 ? '#8b5cf6' : '#06b6d4'}
                  emissive={i % 3 === 0 ? '#00ffff' : i % 3 === 1 ? '#8b5cf6' : '#06b6d4'}
                  emissiveIntensity={0.3}
                />
              </Sphere>
            </Float>
          );
        })}
      </group>
      
      {/* Anillos orbitales */}
      <Ring args={[6, 6.2, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial 
          color="#00ffff" 
          emissive="#00ffff" 
          emissiveIntensity={0.2}
          transparent
          opacity={0.3}
        />
      </Ring>
      
      <Ring args={[8, 8.2, 64]} rotation={[0, Math.PI / 4, 0]}>
        <meshStandardMaterial 
          color="#8b5cf6" 
          emissive="#8b5cf6" 
          emissiveIntensity={0.2}
          transparent
          opacity={0.2}
        />
      </Ring>
    </group>
  );
}

// Componente de campo de formulario
function FormField({ 
  label, 
  type = 'text', 
  name, 
  value, 
  onChange, 
  error, 
  required = false, 
  multiline = false,
  placeholder
}: {
  label: string;
  type?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  multiline?: boolean;
  placeholder?: string;
}) {
  const [isFocused, setIsFocused] = useState(false);
  
  const InputComponent = multiline ? 'textarea' : 'input';
  
  return (
    <motion.div 
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <label className="block text-white/80 text-sm font-medium mb-2">
        {label} {required && <span className="text-neon-red">*</span>}
      </label>
      
      <div className="relative">
        <InputComponent
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          required={required}
          rows={multiline ? 4 : undefined}
          className={`
            w-full px-3 sm:px-4 py-2 sm:py-3 bg-dark-800/50 backdrop-blur-sm border-2 rounded-lg
            text-white placeholder-white/40 transition-all duration-300
            focus:outline-none focus:bg-dark-800/70
            ${error 
              ? 'border-neon-red shadow-glow-red' 
              : isFocused 
                ? 'border-electric-blue shadow-glow-blue' 
                : 'border-white/20 hover:border-white/40'
            }
            ${multiline ? 'resize-none min-h-[80px] sm:min-h-[100px]' : ''}
          `}
        />
        
        {/* Efecto de brillo animado */}
        <motion.div
          className={`absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-300 ${
            isFocused ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.1), transparent)',
            backgroundSize: '200% 100%'
          }}
          animate={isFocused ? {
            backgroundPosition: ['200% 0%', '-200% 0%']
          } : {}}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
      
      {error && (
        <motion.div 
          className="flex items-center space-x-2 mt-2 text-neon-red text-sm"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ExclamationTriangleIcon className="w-4 h-4" />
          <span>{error}</span>
        </motion.div>
      )}
    </motion.div>
  );
}

// Componente de información de contacto
function ContactInfo() {
  const contactItems = [
    {
      icon: EnvelopeIcon,
      label: 'Email',
      value: 'hola@quarkl.cloud',
      color: 'electric-blue',
      gradient: 'from-electric-blue to-neon-blue'
    },
    {
      icon: PhoneIcon,
      label: 'Teléfono',
      value: '+52 (55) 1234-5678',
      color: 'neon-purple',
      gradient: 'from-neon-purple to-pink-500'
    },
    {
      icon: MapPinIcon,
      label: 'Ubicación',
      value: 'Ciudad de México, México',
      color: 'electric-cyan',
      gradient: 'from-electric-cyan to-neon-blue'
    },
    {
      icon: ChatBubbleLeftRightIcon,
      label: 'WhatsApp',
      value: '+52 (55) 9876-5432',
      color: 'neon-green',
      gradient: 'from-green-400 to-neon-blue'
    }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <motion.h3 
        className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 lg:mb-8"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        Información de Contacto
      </motion.h3>
      
      {contactItems.map((item, index) => {
        const IconComponent = item.icon;
        return (
          <motion.div
            key={item.label}
            className="group flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 bg-dark-800/30 backdrop-blur-sm border border-white/10 rounded-lg hover:border-white/30 hover:bg-dark-800/50 transition-all duration-300 cursor-pointer"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            whileHover={{ scale: 1.02, x: 10 }}
          >
            <div className={`p-2 sm:p-3 bg-gradient-to-r ${item.gradient} rounded-lg group-hover:shadow-glow transition-all duration-300`}>
              <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            
            <div>
              <p className="text-white/60 text-xs sm:text-sm font-medium">{item.label}</p>
              <p className="text-white font-semibold text-sm sm:text-base group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                {item.value}
              </p>
            </div>
          </motion.div>
        );
      })}
      
      {/* Redes sociales */}
      <motion.div 
        className="pt-8 border-t border-white/20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <h4 className="text-white/80 text-sm font-semibold uppercase tracking-wide mb-4">
          Síguenos en:
        </h4>
        
        <div className="flex space-x-3 sm:space-x-4">
          {[
            { name: 'LinkedIn', color: 'electric-blue', icon: '💼' },
            { name: 'Instagram', color: 'neon-purple', icon: '📸' },
            { name: 'Twitter', color: 'electric-cyan', icon: '🐦' },
            { name: 'GitHub', color: 'neon-green', icon: '💻' }
          ].map((social, index) => (
            <motion.button
              key={social.name}
              className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-${social.color}/20 to-${social.color}/10 border border-${social.color}/30 rounded-lg flex items-center justify-center text-lg sm:text-xl hover:shadow-glow hover:scale-110 transition-all duration-300`}
              whileHover={{ rotate: 360 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + (index * 0.1), duration: 0.5 }}
            >
              {social.icon}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function Contacto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    empresa: '',
    telefono: '',
    servicio: '',
    mensaje: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }
    
    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'El mensaje es requerido';
    } else if (formData.mensaje.trim().length < 10) {
      newErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simular envío del formulario
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nombre: '',
        email: '',
        empresa: '',
        telefono: '',
        servicio: '',
        mensaje: ''
      });
    }, 3000);
  };

  return (
    <section 
      ref={ref}
      id="contacto"
      className="relative w-full min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 py-8 sm:py-0"
    >
      {/* Fondo 3D */}
      <div className="absolute inset-0 opacity-30">
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={0.5} color="#00ffff" />
          <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
          
          <ContactBackground />
        </Canvas>
      </div>

      {/* Efectos de luz */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />

      {/* Encabezado */}
      <div className="relative z-10 text-center py-4 sm:py-6 lg:py-8 px-4 sm:px-0">
        <motion.h2 
          className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-electric-blue via-neon-blue to-electric-cyan bg-clip-text text-transparent mb-3 sm:mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Contactanos
        </motion.h2>
        
        <motion.div
          className="w-32 h-1 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full mx-auto mb-6"
          initial={{ width: 0 }}
          animate={isInView ? { width: 128 } : {}}
          transition={{ delay: 0.5, duration: 1 }}
        />
        
        <motion.p 
          className="text-sm sm:text-base lg:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed px-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          ¿Listo para transformar tu idea en realidad digital? Hablemos
        </motion.p>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
            {/* Información de contacto */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <ContactInfo />
            </motion.div>

            {/* Formulario */}
            <motion.div
              className="bg-dark-800/30 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <FormField
                      label="Nombre completo"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      error={errors.nombre}
                      required
                      placeholder="Tu nombre"
                    />
                    
                    <FormField
                      label="Email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      error={errors.email}
                      required
                      placeholder="tu@email.com"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <FormField
                      label="Empresa"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleInputChange}
                      placeholder="Tu empresa (opcional)"
                    />
                    
                    <FormField
                      label="Teléfono"
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      placeholder="+52 (55) 1234-5678"
                    />
                  </div>
                  
                  <FormField
                    label="Servicio de interés"
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleInputChange}
                    placeholder="Desarrollo Web, App Móvil, IA, etc."
                  />
                  
                  <FormField
                    label="Mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    error={errors.mensaje}
                    required
                    multiline
                    placeholder="Cuéntanos sobre tu proyecto..."
                  />
                  
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 sm:py-4 px-6 sm:px-8 bg-gradient-to-r from-electric-blue to-neon-blue text-white font-bold rounded-lg shadow-glow-blue hover:shadow-glow-blue-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 sm:space-x-3 text-sm sm:text-base"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <PaperAirplaneIcon className="w-5 h-5" />
                        <span>Enviar Mensaje</span>
                      </>
                    )}
                  </motion.button>
                </form>
              ) : (
                <motion.div 
                  className="text-center py-8 sm:py-12"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <CheckCircleIcon className="w-12 h-12 sm:w-16 sm:h-16 text-neon-green mx-auto mb-3 sm:mb-4" />
                  </motion.div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    ¡Mensaje Enviado!
                  </h3>
                  
                  <p className="text-sm sm:text-base text-white/80">
                    Gracias por contactarnos. Te responderemos pronto.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}