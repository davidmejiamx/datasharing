import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Restaurante Aurora | Landing",
  description: "Landing page del restaurante Aurora con botón de reserva"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
