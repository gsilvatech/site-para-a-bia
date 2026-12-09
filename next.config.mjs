/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Garante que a pasta de mídia privada vá junto com a função na Vercel.
  outputFileTracingIncludes: {
    "/api/media/[name]": ["./private-media/**/*"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
