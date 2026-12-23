/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // Next 16 only serves qualities listed here
    qualities: [75, 95, 100],
  },
};

module.exports = nextConfig;
