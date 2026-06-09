import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zahri Aksa Dautd | Full Stack Web Developer & UI/UX Designer",
  description: "Jasa pembuatan website profesional: Company Profile, Landing Page, Sistem Informasi, UI/UX Design. Hubungi untuk konsultasi gratis!",
  keywords: "jasa website, web developer freelance, pembuatan website murah, UI/UX designer, Next.js developer Indonesia",
  authors: [{ name: "Zahri Aksa Dautd" }],
  openGraph: {
    title: "Zahri Aksa Dautd | Full Stack Web Developer & UI/UX Designer",
    description: "Jasa pembuatan website profesional: Company Profile, Landing Page, Sistem Informasi, UI/UX Design.",
    url: "https://yourdomain.com/",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://yourdomain.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zahri Aksa Dautd | Full Stack Web Developer & UI/UX Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zahri Aksa Dautd | Full Stack Web Developer & UI/UX Designer",
    description: "Jasa pembuatan website profesional untuk bisnis Anda.",
    images: ["https://yourdomain.com/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${poppins.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-bg text-text min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
