import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    //disable pages
    return [
      {
        source: "/work",
        destination: "/",
        permanent: false,
      },
      {
        source: "/case-studies",
        destination: "/",
        permanent: false,
      },
      {
        source: "/case-studies/:slug*",
        destination: "/",
        permanent: false,
      },
      {
        source: "/journey",
        destination: "/",
        permanent: false,
      },
      {
        source: "/lab",
        destination: "/",
        permanent: false,
      },
      {
        source: "/writing",
        destination: "/",
        permanent: false,
      },
      {
        source: "/writing/:slug*",
        destination: "/",
        permanent: false,
      },
      {
        source: "/beyond-code",
        destination: "/",
        permanent: false,
      },
      {
        source: "/contact",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
