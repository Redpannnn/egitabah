import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "The Wedding of Egi & Tabah",
  description:
    "Undangan pernikahan Egi & Tabah — Selasa, 5 Januari 2027, Pemberkatan di Gereja GBKP Runggun Jadimeriah & Resepsi di Jambur Tamsaka Medan. Merupakan suatu kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir.",
  keywords: [
    "undangan pernikahan",
    "wedding invitation",
    "Egi",
    "Tabah",
    "Egi Tabah",
  ],
  openGraph: {
    title: "The Wedding of Egi & Tabah",
    description:
      "Undangan pernikahan Egi & Tabah — Selasa, 5 Januari 2027.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-background text-foreground">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
