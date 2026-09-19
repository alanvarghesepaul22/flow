import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: { default: "DevDaily", template: "%s | DevDaily" },
  description: "DevDaily combines daily planning, deep work, healthy habits, fitness, and reflection in one personal workspace.",
  keywords: [
    "interval workout timer",
    "HIIT timer",
    "Tabata timer",
    "circuit training timer",
    "fitness app",
    "workout timer",
    "exercise timer",
    "gym timer",
    "strength training timer",
    "fitness tracker",
    "workout planner",
    "exercise tracker",
    "interval training",
    "workout app",
    "fitness timer",
    "training timer",
    "workout builder",
    "exercise routine",
    "fitness goals",
    "workout progress",
    "gym workout",
    "home workout",
    "fitness training",
    "workout management",
    "exercise management",
    "fitness technology",
    "workout tracking",
    "exercise scheduling",
    "fitness motivation"
  ],
  authors: [{ name: "Flow Fitness Team" }],
  creator: "Flow",
  publisher: "Flow",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "DevDaily",
    description: "Plan your day, focus deeply, and move consistently.",
    url: "http://localhost:3000",
    siteName: "DevDaily",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/icon.svg",
        width: 192,
        height: 192,
        alt: "Flow - Workout Timer App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevDaily",
    description: "Plan your day, focus deeply, and move consistently.",
    images: ["/icon.svg"],
    creator: "@flowworkout",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.svg",
  },
};

export function generateViewport(): Viewport {
  return {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#A4FF4F',
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
