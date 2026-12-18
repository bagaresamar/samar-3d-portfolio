import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samar Bagare | Creative Developer",
  description:
    "Creative developer portfolio featuring interactive 3D experiences, AI and modern web development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}