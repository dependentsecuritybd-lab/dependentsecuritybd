import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dependent Force | Professional Security Guard & Escort Services in Dhaka",
  description:
    "Dependent Force provides trained security guards, VIP protection & motorcycle escort, female security officers, fire safety training, and facility support across Dhaka and Bangladesh.",
  keywords: [
    "Dependent Force",
    "security guard service Dhaka",
    "VIP escort Bangladesh",
    "security training academy Dhaka",
    "Dhaka Cantonment security agency",
    "industrial security guards Bangladesh",
    "female security officer Dhaka",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#f6f7f5] text-[#0f1722]">
        {children}
      </body>
    </html>
  );
}
