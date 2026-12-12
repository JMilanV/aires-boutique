import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ToastProvider } from "@/components/ToastContext";
import { WishlistProvider } from "@/components/WishlistContext";

export const metadata: Metadata = {
  title: "Aires Boutique | Moda Femenina en Osorno, Chile",
  description:
    "Boutique femenina en Osorno, Región de Los Lagos. Vestidos, carteras, gafas, ropa deportiva, zapatillas y probador virtual.",
  icons: {
    icon: "/logo-a.png",
    apple: "/logo-a.png",
  },
  openGraph: {
    title: "Aires Boutique by Andrea Hernández",
    description:
      "Moda femenina curada en Osorno con envíos a todo Chile. Todo método de pago.",
    images: ["/logo-aires.png"],
    locale: "es_CL",
    type: "website",
  },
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
          <WishlistProvider>
            <Navbar />
            <main className="flex-1 pt-20 sm:pt-24">{children}</main>
            <Footer />
          </WishlistProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
