import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Next.js 16 的开发服务器只信任 localhost 来源。用局域网 IP（如
  // http://192.168.1.5:3000）打开时，dev 资源（HMR、dev 字体等）会被 403
  // 拦下：页面照样渲染，但 React 不会 hydrate，表现成侧边栏展不开、搜索
  // 打不开、主题点了没反应，控制台却看不到报错。这里放行常见内网地址段，
  // 只对 `next dev` 生效，生产构建不受影响；其他网段接着往数组里加即可。
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.16.*.*', '*.local'],
  output: process.env.BUILD_STANDALONE === 'true' ? 'standalone' : undefined,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.slingacademy.com',
        port: ''
      }
    ]
  },
  transpilePackages: ['geist'],
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
  }
};

export default nextConfig;
