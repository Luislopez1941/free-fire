import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'freefiremobile-a.akamaihd.net',
        port: '',
        pathname: '/common/web_event/official2.ff.garena.all/img/20228/**',
      },
    ],
  },
};

export default nextConfig;
