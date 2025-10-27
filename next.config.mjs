/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // 👈 needed for static export
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  basePath: "/github", // 👈 your repo name
  assetPrefix: "/github/", // 👈 same as basePath
};

export default nextConfig;
