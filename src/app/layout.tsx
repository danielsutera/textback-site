import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TextBack — Never Lose a Customer to Voicemail",
  description: "When you miss a call, TextBack instantly texts your customer so they don't call your competitor. Set up in 5 minutes. $39/mo.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}
