import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnAlert — Email alerts when customers show churn signals",
  description: "Monitors SaaS usage patterns and sends email alerts to sales teams when customers exhibit pre-churn behaviors."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5f8fa0ec-510b-42c8-ad60-bfaaa4f1b4c9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
