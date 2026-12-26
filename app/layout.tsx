import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { MotionConfig } from "motion/react";
import { DeviceProvider } from "@/components/DeviceProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Rajeshwar Deshmukh — Principal & Professor of Engineering",
    template: "%s · Dr. Rajeshwar Deshmukh",
  },
  description:
    "Academic portfolio of Dr. Rajeshwar Deshmukh, Principal & Professor of Mechanical Engineering, featuring leadership trajectory, research publications, patents, academic CV, and correspondence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#F4F1EA] text-[#181817] antialiased selection:bg-[#284599] selection:text-white flex min-h-[100dvh] flex-col">
        <MotionConfig reducedMotion="user">
          <DeviceProvider>
            <SmoothScrollProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </SmoothScrollProvider>
          </DeviceProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
