import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Video Idea PDF Generator",
  description: "Generate professional PDF deliverables for YouTube video ideas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
