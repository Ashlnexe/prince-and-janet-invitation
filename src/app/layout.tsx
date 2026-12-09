import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "N8 Labs — Independent Software Studio",
  description: "Custom websites, point-of-sale systems and content platforms built around the way your business works.",
  icons: { icon: "/studio-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
