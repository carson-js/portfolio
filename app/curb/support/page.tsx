import type { Metadata, Viewport } from "next";
import CurbSupport from "./CurbSupport";

export const metadata: Metadata = {
  title: "Support — Curb",
  description:
    "Frequently asked questions, troubleshooting, and contact details for Curb 3.0 on iPhone, iPad, Mac, and Apple Watch.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9edec" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1715" },
  ],
};

export default function CurbSupportPage() {
  return <CurbSupport />;
}
