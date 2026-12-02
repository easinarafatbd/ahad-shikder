/** @type {import('next').NextConfig} */
// Exported as static files so it can be hosted on Cloudflare Pages.
const nextConfig = {
  reactCompiler: true,
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
