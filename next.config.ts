import type { NextConfig } from "next";

// إعدادات Next.js بتاعة المشروع.
// ملاحظة مهمة: المشروع كان مفعّل فيه cacheComponents، بس الخاصية دي بتجبر أي قراءة
// من الداتابيز أو السيشن إنها تكون جوه <Suspense> وبتزوّد تعقيد كبير على مشروع
// بالحجم ده. شيلناها عشان كل صفحة تتعامل مع بياناتها بشكل مباشر وبساطة.
const isProd = process.env.NODE_ENV === "production";

// Content-Security-Policy. Next.js بيحقن سكريبتات inline، فبنسمح بـ 'unsafe-inline'
// للسكريبت والستايل مع قفل باقي المصادر على النطاقات اللي الموقع بيستخدمها فعلًا
// (Google Tag Manager/Analytics وخطوط Google). 'unsafe-eval' للتطوير بس (HMR).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.adtrafficquality.google https://googleads.g.doubleclick.net`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://pagead2.googlesyndication.com https://*.adtrafficquality.google https://googleads.g.doubleclick.net",
  "frame-src https://www.googletagmanager.com https://googleads.g.doubleclick.net https://*.googlesyndication.com https://tpc.googlesyndication.com https://*.adtrafficquality.google",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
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
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000; includeSubDomains",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // حد أقصى لحجم جسم الطلبات اللي بتعدّي من الـ proxy.
    proxyClientMaxBodySize: "21mb",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  turbopack: {
    rules: {
      // Tailwind v4 محتاج الـ loader ده عشان يشتغل مع Turbopack.
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
