import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind v4 is compiled through Turbopack in this project template.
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
