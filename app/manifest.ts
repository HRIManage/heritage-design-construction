import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Web app manifest: the name and lotus icon used when someone adds the site to a phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "Heritage D&C",
    start_url: "/",
    display: "browser",
    background_color: "#141517",
    theme_color: "#141517",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
