const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff"
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN"
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin"
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()"
  }
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The static FocusTrace pages these routes replaced. delete-account.html stays:
  // earlier test versions could have accounts.
  async redirects() {
    return [
      { source: "/focustrace/privacy.html", destination: "/focustrace/privacy", permanent: true },
      { source: "/focustrace/terms.html", destination: "/focustrace/terms", permanent: true },
      { source: "/focustrace/index.html", destination: "/projects/focustrace", permanent: true }
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders
      }
    ];
  }
};

export default nextConfig;
