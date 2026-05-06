import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "xiaohei.dev — personal console",
  description: "A personal console for AI coding, product experiments, and modern self-management.",
  openGraph: {
    title: "xiaohei.dev — personal console",
    description: "AI coding, product experiments, writing, and personal systems.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
