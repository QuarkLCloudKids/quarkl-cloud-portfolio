'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HomeIcon, 
  UserGroupIcon, 
  CogIcon, 
  ChatBubbleLeftRightIcon, 
  EnvelopeIcon 
} from '@heroicons/react/24/outline';

interface Section {
  id: string;
  title: string;
}

interface CircularNavigationProps {
  sections: Section[];
  currentSection: number;
  onNavigate: (index: number) => void;
}

const icons = [
  HomeIcon,
  UserGroupIcon,
  CogIcon,
  ChatBubbleLeftRightIcon,
  EnvelopeIcon
];

export function CircularNavigation({ sections, currentSection, onNavigate }: CircularNavigationProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);

  const centerButtonVariants = {
    initial: { scale: 1, rotate: 0 },
    hover: { scale: 1.1, rotate: 180 },
    expanded: { scale: 1.2, rotate: 360 }
  };

  const menuItemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0,
      x: 0,
      y: 0
    },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      x: Math.cos((i * 2 * Math.PI) / (sections.length - 1) - Math.PI / 2) * 120,
      y: Math.sin((i * 2 * Math.PI) / (sections.length - 1) - Math.PI / 2) * 120,
      transition: {
        delay: i * 0.1,
        type: "spring" as const,
        stiffness: 300,
        damping: 20
      }
    })
  };

  return (
    <div className="fixed left-4 sm:left-8 top-1/2 transform -translate-y-1/2 z-50">
      <div className="relative">
        {/* Botón central */}
        <motion.button
          className="relative w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink rounded-full flex items-center justify-center shadow-lg shadow-neon-blue/25 border border-neon-blue/30"
          variants={centerButtonVariants}
          initial="initial"
          whileHover="hover"
          animate={isExpanded ? "expanded" : "initial"}
          onMouseEnter={() => {
            if (hoverTimeout) clearTimeout(hoverTimeout);
            setIsExpanded(true);
          }}
          onMouseLeave={() => {
            const timeout = setTimeout(() => setIsExpanded(false), 800);
            setHoverTimeout(timeout);
          }}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {/* Efecto de brillo interno */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full" />
          
          {/* Icono central */}
          <motion.div
            className="relative z-10 text-white"
            animate={{ rotate: isExpanded ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="sm:w-6 sm:h-6">
              <path 
                d="M12 2L2 7L12 12L22 7L12 2Z" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M2 17L12 22L22 17" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <path 
                d="M2 12L12 17L22 12" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
          
          {/* Anillo de brillo exterior */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-neon-blue/50"
            animate={{
              scale: isExpanded ? [1, 1.3, 1] : 1,
              opacity: isExpanded ? [0.5, 0, 0.5] : 0.5
            }}
            transition={{
              duration: 2,
              repeat: isExpanded ? Infinity : 0,
              ease: "easeInOut"
            }}
          />
        </motion.button>

        {/* Elementos del menú radial */}
        <AnimatePresence>
          {isExpanded && sections.map((section, index) => {
            if (index === 0) return null; // Skip el primer elemento (centro)
            
            const IconComponent = icons[index] || HomeIcon;
            const isActive = currentSection === index;
            
            return (
              <motion.button
                key={index}
                className={`absolute w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-br from-neon-blue to-neon-purple shadow-lg shadow-neon-blue/50 border border-neon-blue/50' 
                    : 'bg-black/80 border border-white/20 hover:border-neon-blue/50 hover:bg-neon-blue/10'
                }`}
                style={{
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
                variants={menuItemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                custom={index - 1}
                onClick={() => onNavigate(index)}
                onMouseEnter={() => {
                  if (hoverTimeout) clearTimeout(hoverTimeout);
                  setIsExpanded(true);
                }}
                onMouseLeave={() => {
                  const timeout = setTimeout(() => setIsExpanded(false), 800);
                  setHoverTimeout(timeout);
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Efecto de brillo */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full"
                    animate={{
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}
                
                <IconComponent 
                  className={`w-4 h-4 sm:w-5 sm:h-5 relative z-10 ${
                    isActive ? 'text-white' : 'text-white/70'
                  }`} 
                />
                
                {/* Tooltip */}
                <motion.div
                  className="absolute left-12 sm:left-16 top-1/2 transform -translate-y-1/2 bg-black/90 text-white text-xs px-2 sm:px-3 py-1 rounded-lg border border-neon-blue/30 whitespace-nowrap hidden sm:block"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ delay: 0.2 }}
                >
                  {section?.title || 'Sección'}
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-black/90 border-l border-b border-neon-blue/30 rotate-45" />
                </motion.div>
              </motion.button>
            );
          })}
        </AnimatePresence>
        
        {/* Indicador de sección actual */}
        <motion.div
          className="absolute -right-4 sm:-right-6 top-1/2 transform -translate-y-1/2 text-white/50 text-xs font-medium hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col items-center space-y-1">
            <div className="w-1 h-8 bg-gradient-to-b from-neon-blue to-transparent rounded-full" />
            <span className="transform rotate-90 whitespace-nowrap">
              {sections[currentSection]?.title || 'Sección'}
            </span>
            <div className="w-1 h-8 bg-gradient-to-t from-neon-blue to-transparent rounded-full" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}