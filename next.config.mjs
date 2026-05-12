/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vietnamcredit.com.vn",
        pathname: "/Images/**",
      },
      {
        protocol: "https",
        hostname: "vietnamcredit.com.vn",
        pathname: "/Media/**",
      },
    ],
  },
};

export default nextConfig;
