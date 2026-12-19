import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VEDOMA DIGITAL",
    short_name: "VEDOMA",
    description: "Digital marketing agency in Indore, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2330f5",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
