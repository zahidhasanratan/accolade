/** @type {import('next').NextConfig} */
const apiHostname = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost").hostname;
  } catch {
    return "localhost";
  }
})();

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: apiHostname,
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: apiHostname,
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
