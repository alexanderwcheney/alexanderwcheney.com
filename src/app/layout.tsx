import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alexander W Cheney",
  description:
    "Alex Cheney. Good conversations, quiet attention, and links to WePray and 100 Coffees.",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en" className={newsreader.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
};

export default RootLayout;
