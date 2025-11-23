import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agri Brazil Success - Investment Platform",
  description: "The Future of Agricultural Investment",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
