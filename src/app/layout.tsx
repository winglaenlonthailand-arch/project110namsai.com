
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PROJECT 110 | A Private Sanctuary in Nature",
  description:
    "Discover PROJECT 110, a proposed private nature community in Phu Phiang, Nan, Thailand. A vision for independent living, privacy and meaningful connection in nature.",
  applicationName: "PROJECT 110",
  keywords: [
    "PROJECT 110",
    "Private Nature Community",
    "Nan Thailand",
    "Phu Phiang",
    "Independent Living",
    "Nature Retreat",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-L8C5N600SZ"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-L8C5N600SZ');
          `}
        </Script>
      </body>
    </html>
  );
}
