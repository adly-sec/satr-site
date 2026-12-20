/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pure static site: `next build` writes ./out, deployable on Vercel (or any static host).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
