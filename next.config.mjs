/** @type {import('next').NextConfig} */
const isDocker = process.env.IS_DOCKER === "true";
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  output: isDocker ? "standalone" : undefined,
};
export default nextConfig;
