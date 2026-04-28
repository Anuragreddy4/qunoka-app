import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/Shell";

export const metadata: Metadata = {
  title: "Qunoka Labs",
  description: "AI-powered website builder",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
