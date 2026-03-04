import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CS Health Checker — AI Analyst for Customer Success Teams",
  description:
    "The AI analyst your CS team can't afford to hire. Trajectory analysis, pattern detection, and hypothesis generation — proactively surfaced before you ask.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
