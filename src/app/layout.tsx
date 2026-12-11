import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ToastProvider } from "@/components/ToastContext";

export const metadata: Metadata = {
  title: "Aires Boutique | Moda Femenina en Osorno, Chile",
  description:
    "Boutique femenina minimalista en Osorno, Región de Los Lagos. Vestidos, ropa deportiva, gafas, calzado y probador virtual con IA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col bg-white text-charcoal antialiased">
        <ToastProvider>
          <Navbar />
          <main className="flex-1 pt-20 sm:pt-24">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
