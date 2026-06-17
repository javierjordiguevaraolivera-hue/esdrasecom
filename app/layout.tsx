import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ezras Ikom | Tienda online",
  description:
    "Ezras Ikom ofrece productos practicos, pedidos organizados y atencion clara para compras online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
