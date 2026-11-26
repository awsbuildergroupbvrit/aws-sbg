/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 90 is used for portraits so faces stay sharp.
  images: { qualities: [75, 90] },
};

export default nextConfig;
