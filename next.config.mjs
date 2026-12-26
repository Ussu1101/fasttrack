/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/fasting-methods/16-8", destination: "/guides/16-8-intermittent-fasting-guide", permanent: true },
      { source: "/fasting-methods/14-10", destination: "/guides/14-10-intermittent-fasting-guide", permanent: true },
      { source: "/fasting-methods/18-6", destination: "/guides/18-6-intermittent-fasting-guide", permanent: true },
      { source: "/guides/intermittent-fasting-and-exercise", destination: "/guides/exercise-while-fasting", permanent: true },
      { source: "/guides/intermittent-fasting-and-sleep", destination: "/guides/fasting-and-sleep", permanent: true },
      { source: "/guides/intermittent-fasting-and-hunger", destination: "/guides/how-to-handle-hunger", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: https:",
              "connect-src 'self'",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
