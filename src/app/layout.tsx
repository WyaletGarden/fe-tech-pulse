import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ReadingListProvider } from "@/context/ReadingListContext";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ReadingListStatus from "@/components/features/ReadingListStatus";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechPulse",
  description:
    "A technology news and cryptocurrency market tracking platform.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReadingListProvider>
          <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
            <Navbar />
            <ReadingListStatus />

            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
              {children}
            </main>

            <Footer />
          </div>
        </ReadingListProvider>
      </body>
    </html>
  );
}
