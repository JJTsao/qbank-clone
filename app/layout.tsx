import type { Metadata } from "next";
import "./globals.css";
import { RoleProvider } from "@/lib/roleContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "題庫王 QBank — AI 智能題庫系統",
  description: "讓補習班老師從出題苦海中解脫，AI 智能組卷，學生精準練習，家長即時掌握學習動態。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <RoleProvider>
          <Navbar />
          {children}
        </RoleProvider>
      </body>
    </html>
  );
}
