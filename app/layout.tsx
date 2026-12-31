import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUMI — My Learning Universe",
  description: "A personal learning universe for curious minds.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
