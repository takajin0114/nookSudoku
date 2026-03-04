import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "nook Sudoku",
  description: "解けないを学びに変える、知的で静かな数独",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen paper-texture antialiased">{children}</body>
    </html>
  );
}
