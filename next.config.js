/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimizaciones para paquetes 3D
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  
  // Configuración de webpack para Three.js
  webpack: (config, { isServer }) => {
    // Configurar fallbacks para Node.js APIs en el cliente
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    
    // Configurar loaders para archivos 3D
    config.module.rules.push({
      test: /\.(glb|gltf|fbx|obj)$/,
      use: {
        loader: 'file-loader',
        options: {
          publicPath: '/_next/static/models/',
          outputPath: 'static/models/',
        },
      },
    });
    
    return config;
  },
  
  // Optimizaciones de rendimiento
  compress: true,
  
  // Configuración de imágenes
  images: {
    domains: [],
    formats: ['image/webp', 'image/avif'],
  },
  
  // Variables de entorno
  env: {
    CUSTOM_KEY: 'portfolio-3d',
  },
};

module.exports = nextConfig;