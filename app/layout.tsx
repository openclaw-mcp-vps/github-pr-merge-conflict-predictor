import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PR Conflict Predictor – Predict Merge Conflicts Before They Happen",
  description: "Analyze open GitHub PRs and predict merge conflicts before they occur. Get optimal merge ordering suggestions to keep your team unblocked."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="94fa4662-aaf2-4a41-8a06-6d3ba5ab6834"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
