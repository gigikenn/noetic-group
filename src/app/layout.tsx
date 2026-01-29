import type { Metadata } from "next";
import "./globals.css";

import { CustomCursor } from "@/components/CustomCursor";
import { IntroLoader } from "@/components/IntroLoader";

export const metadata: Metadata = {
  title: "Noetic Group",
  description: "Noetic Group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <IntroLoader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
