import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const title = "Purdue Hackers Bar | Hack Night drink mixer";
const description =
  "Browse the ingredient list from the Purdue Hackers Bar at Hack Night. Shuffle the menu for a random combination to try.";
const url = "https://drinks.purduehackers.com/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", siteName: "Purdue Hackers" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={GeistMono.className}>{children}</body>
    </html>
  );
}
