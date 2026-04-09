import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrivacyFast — Free Privacy Policy Generator (GDPR + CCPA Compliant)",
  description: "Generate a comprehensive, legally compliant privacy policy in 5 minutes. GDPR, CCPA, CalOPPA compliant. Free. No signup required.",
  keywords: ["privacy policy generator", "GDPR privacy policy", "CCPA privacy policy", "free privacy policy", "website privacy policy"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
