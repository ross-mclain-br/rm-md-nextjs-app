import type { NextConfig } from 'next';
import { redirects } from './src/lib/redirects';

const nextConfig: NextConfig = {
  redirects: async () => redirects
};

export default nextConfig;
