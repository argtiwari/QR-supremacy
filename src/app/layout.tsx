import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// --- YAHAN APNI BRANDING KAREIN ---
export const metadata: Metadata = {
  title: "QR Supremacy | Created by ArgCoding", // Browser Tab Name
  description: "Next-Gen AI Powered QR Code Generator. Create custom, artistic, and branded QR codes in seconds.",
  keywords: ["QR Code", "AI QR", "React", "Next.js", "ArgCoding", "Web Developer"],
  authors: [{ name: "ArgCoding", url: "https://argcoding.vercel.app/" }], // Apna portfolio link dalein
  openGraph: {
    title: "QR Supremacy - Future of QR Codes",
    description: "Generate beautiful, custom QR codes with AI styling.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}