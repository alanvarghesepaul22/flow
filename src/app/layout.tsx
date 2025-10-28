import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BottomNavigation } from "@/components/BottomNavigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Flow - Advanced Interval Workout Timer & Fitness Tracker",
    template: "%s | Flow Workout App"
  },
  description: "Flow: Professional interval workout timer for HIIT, Tabata, circuit training. Create custom routines, track progress, manage exercises. Perfect for fitness enthusiasts, athletes, gym goers. Features drag-drop workout builder, audio cues, history tracking.",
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
  metadataBase: new URL("https://www.flow.theavp.in"),
  alternates: {
    canonical: "https://www.flow.theavp.in",
  },
  openGraph: {
    title: "Flow - Advanced Interval Workout Timer & Fitness Tracker",
    description: "Professional interval workout timer for HIIT, Tabata, circuit training. Create custom routines, track progress, manage exercises with drag-drop builder.",
    url: "https://www.flow.theavp.in",
    siteName: "Flow Workout App",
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
    title: "Flow - Advanced Interval Workout Timer",
    description: "Professional workout timer for HIIT, Tabata, circuit training. Create custom routines with drag-drop builder.",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased pb-16`}
      >
        {children}
        <BottomNavigation />
      </body>
    </html>
  );
}
