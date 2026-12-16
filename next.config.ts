import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 builds a plain static copy of the site for review links.
// The live site on Vercel uses the normal build, which also runs the enquiry form's server code.
const exportPreview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(exportPreview
    ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } }
    : {
        images: { formats: ["image/avif", "image/webp"] },
        async redirects() {
          // Old addresses from the first version of the site keep working.
          return [
            { source: "/index.html", destination: "/", permanent: true },
            { source: "/privacy.html", destination: "/privacy", permanent: true },
            { source: "/terms.html", destination: "/terms", permanent: true },
          ];
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
