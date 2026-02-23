import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    template: "%s | Tallodden Bike Park",
    default: "Tallodden Bike Park",
  },
  description:
    "Tallodden Bike Park – utfordrende stier for alle nivåer. Sjekk løypestatus, galleri og nyheter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb">
      <body className="min-h-screen flex flex-col bg-surface text-surface-dark">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
