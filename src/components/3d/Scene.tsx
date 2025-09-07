'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import { RotatingCube } from './RotatingCube';

interface SceneProps {
  className?: string;
}

export function Scene({ className }: SceneProps) {
  return (
    <Canvas
      camera={{
        position: [0, 0, 6],
        fov: 45,
        near: 0.1,
        far: 200,
      }}
      shadows
      gl={{
        antialias: true,
        alpha: true,
      }}
      dpr={[1, 2]}
      className={className}
    >
        <Suspense fallback={null}>
          {/* Iluminación */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          
          {/* Entorno */}
          <Environment preset="city" />
          
          {/* Objetos 3D */}
          <RotatingCube />
          
          {/* Sombras de contacto */}
          <ContactShadows
            position={[0, -1.4, 0]}
            opacity={0.4}
            scale={10}
            blur={2.4}
            far={4.4}
          />
          
          {/* Controles de órbita */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={10}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI - Math.PI / 6}
          />
        </Suspense>
      </Canvas>
  );
}