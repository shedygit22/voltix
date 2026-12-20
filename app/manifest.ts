import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f6f6f1",
    theme_color: "#0c1b26",
    icons: [{ src: "/images/voltix-mark.png", sizes: "512x512", type: "image/png" }],
  };
}
