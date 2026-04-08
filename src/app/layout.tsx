import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Game Review Hub - Rate & Review Games",
  description:
    "Add, rate, and review your favorite video games. Keep track of your top games and share reviews!",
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