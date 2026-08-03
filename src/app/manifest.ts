import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Biolivier for Gifts",
    short_name: "Biolivier",
    description:
      "Animal-assisted life coaching, workshops, art, and bespoke pet portraiture by Claire Olivier.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#f7f3ec",
    theme_color: "#334b3a",
    categories: ["lifestyle", "education", "shopping"],
    icons: [
      {
        src: "/assets/pwa/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/assets/pwa/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/assets/pwa/maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/assets/pwa/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Book a Session",
        short_name: "Book",
        description: "Enquire about coaching, workshops, portraits, or gifts.",
        url: "/book",
        icons: [{ src: "/assets/pwa/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Pet Portraits",
        short_name: "Portraits",
        description: "Explore Claire Olivier's bespoke pet portrait work.",
        url: "/portraits",
        icons: [{ src: "/assets/pwa/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Shop Gifts",
        short_name: "Shop",
        description: "Browse Biolivier for Gifts products.",
        url: "/shop",
        icons: [{ src: "/assets/pwa/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
