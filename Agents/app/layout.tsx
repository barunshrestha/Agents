import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Calendar",
  description: "Log daily events and tasks, then mark them complete.",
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
