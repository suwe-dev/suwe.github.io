import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Suwethan Portfolio",
        short_name: "Suwethan",
        description: "Software Engineer Portfolio",
        start_url: "/",
        display: "standalone",
        background_color: "#0a0a0a",
        theme_color: "#0a0a0a",
        icons: [
            {
                src: "/og-image.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/og-image.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}