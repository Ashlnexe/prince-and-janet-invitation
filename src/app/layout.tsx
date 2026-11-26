import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "N8 Labs | Software & Automation, Engineered.",
  description:
    "N8 Labs builds web apps, workflow automations, AI agents, cloud and network infrastructure for businesses that want to move faster.",
  icons: { icon: "/logo.png" },
  openGraph: {
    title: "N8 Labs | Software & Automation, Engineered.",
    description: "Software, automations and AI systems for companies that want to operate faster and leaner.",
    images: ["/logo.png"],
    type: "website",
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${jetbrains.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
