import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Backend Setup CLI",
  description: "Scaffold a production-ready backend in seconds with a simple CLI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-animated text-gray-100">
        {/* Background overlay */}
        <div className="fixed inset-0 bg-grid pointer-events-none" />

        {/* App content */}
        <div className="relative z-10">
          <Navbar/>
          {children}
        </div>
      </body>
    </html>
  );
}
