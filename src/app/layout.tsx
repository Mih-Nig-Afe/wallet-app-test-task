import type { Metadata, Viewport } from "next";
import "@/lib/fontawesome";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wallet App",
  description: "Transactions list and detail",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
