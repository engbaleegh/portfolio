import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Baleegh Al-Soriehy — Portfolio",
    short_name: "Baleegh",
    start_url: "/",
    display: "standalone",
    background_color: "#06060b",
    theme_color: "#06060b",
    icons: [
      { src: "/logo-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
