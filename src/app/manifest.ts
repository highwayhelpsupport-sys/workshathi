import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WorkerSathi.com — Delhi NCR Construction Marketplace",
    short_name: "WorkerSathi",
    description:
      "Har Nirman Ka Bharosemand Sathi — Verified Construction Workers, GST Material Dealers & Machinery Rentals across Delhi NCR.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F7FA",
    theme_color: "#102B4E",
  };
}
