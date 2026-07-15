import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://suwe-dev.github.io"),

    title: {
        default: "Suwethan M | Software Engineer",
        template: "%s | Suwethan M",
    },

    description: "Software Engineer specializing in backend systems, distributed architectures, cloud-native applications, and modern web technologies.",

    applicationName: "Suwethan Portfolio",
    authors: [
        {
            name: "Suwethan M",
            url: "https://suwe-dev.github.io",
        },
    ],
    creator: "Suwethan M",
    publisher: "Suwethan M",

    alternates: {
        canonical: "/",
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
        },
    },

    openGraph: {
        type: "website",
        url: "https://suwe-dev.github.io",
        siteName: "Suwethan Portfolio",
        title: "Suwethan M | Software Engineer",
        description: "Full Stack Software Engineer building scalable systems and modern web applications.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "Suwethan M Portfolio",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Suwethan M | Software Engineer",
        description: "Full Stack Software Engineer building scalable systems and modern web applications.",
        images: ["/og-image.png"],
    },

    icons: {
        icon: "/favicon.svg",
        apple: "/apple-touch-icon.png",
    },

    manifest: "/manifest.webmanifest",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
            {children}
        </body>
      </html>
    );
}
