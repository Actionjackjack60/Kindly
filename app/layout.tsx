import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kindly",
  description: "A gentle language learning app with slightly odd example sentences."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
