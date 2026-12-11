import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import ThreeBackground from "./components/ThreeBackground";
import ScrollAnimation from "./components/ScrollAnimation";
import Navbar from "./components/Navbar";
import PageTransition from "./components/PageTransition";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "MD RAJA ANSARI • Full Stack Developer",
  description:
    "Full Stack Developer specializing in React, Next.js, Node.js, and scalable SaaS applications.",
  openGraph: {
    images: [{ url: "/MD.png" }],
  },
  icons: {
    icon: "/MD.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#050507] text-white antialiased">
        <Suspense fallback={null}>
          <ScrollAnimation />
        </Suspense>
        <ThreeBackground />
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <Suspense fallback={children}>
          <PageTransition>
            <div className="flex-1">{children}</div>
            <Footer />
          </PageTransition>
        </Suspense>
      </body>
    </html>
  );
}
