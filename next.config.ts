import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import imageWidths from "./src/image-widths.json";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Development only: lets phones on the same Wi-Fi open the dev server by IP address.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*"],
  images: {
    loader: "custom",
    loaderFile: "./src/image-loader.ts",
    imageSizes: imageWidths.slice(0, 1),
    deviceSizes: imageWidths.slice(1),
  },
  // Live redirects and headers are in public/_redirects and public/_headers.
  ...(process.env.NODE_ENV === "production"
    ? { output: "export" as const }
    : { redirects: async () => [{ source: "/", destination: "/fr", permanent: false }] }),
};

export default withNextIntl(nextConfig);
