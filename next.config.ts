import type { NextConfig } from 'next';
const nextConfig: NextConfig = { images: { remotePatterns: [{ protocol: 'https', hostname: 'objectstorage.ap-dcc-gazipur-1.oraclecloud15.com' }, { protocol: 'https', hostname: 'images.seeklogo.com' }] } };
export default nextConfig;
