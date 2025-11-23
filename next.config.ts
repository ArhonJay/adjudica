import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Empty turbopack config to silence Next.js 16 warning
  // The webpack config below is still needed for pino externalization
  turbopack: {},
  
  webpack: (config, { isServer }) => {
    // Externalize pino and related packages on server
    if (isServer) {
      config.externals.push({
        pino: 'commonjs pino',
        'pino-pretty': 'commonjs pino-pretty',
        'thread-stream': 'commonjs thread-stream',
      });
    }
    
    // Polyfills for client-side
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
      crypto: false,
      stream: false,
      http: false,
      https: false,
      zlib: false,
      path: false,
      os: false,
    };
    
    return config;
  },
};

export default nextConfig;
