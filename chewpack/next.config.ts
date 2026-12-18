import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Lets `next dev` work when opened from the LAN address (e.g. on a phone).
  allowedDevOrigins: ['10.0.0.5'],
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      {
        // The Netlify subdomain serves the same site; send it to the real domain.
        source: '/:path*',
        has: [{ type: 'host', value: 'chewpack.netlify.app' }],
        destination: 'https://chewpack.app/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
