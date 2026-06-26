import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "NeuralFlow AI — Next-Gen Data Automation Platform",
  description: "Automate your data workflows with AI-powered intelligence. Real-time processing, smart analytics, and seamless integrations.",
  keywords: "AI automation, data platform, machine learning, workflow automation",
  openGraph: {
    title: "NeuralFlow AI — Next-Gen Data Automation Platform",
    description: "Automate your data workflows with AI-powered intelligence.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}