import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ReadingListProvider } from "@/context/ReadingListContext";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ReadingListStatus from "@/components/features/ReadingListStatus";

const inter = Inter({
  variable: "--font-inter",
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
      <body className={`${inter.variable} antialiased`}>
        <ReadingListProvider>
          <div className="flex min-h-screen flex-col bg-background text-on-background">
            <Navbar />
            <ReadingListStatus />

            <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-space-xl sm:py-10">
              {children}
            </main>

            <Footer />
          </div>
        </ReadingListProvider>
      </body>
    </html>
  );
}
