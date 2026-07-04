import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://vidhiarchitects.in"),
  title: {
    default: "Sagar Shelke | Full stack developer",
    template: "%s | Sagar Shelke",
  },
  description:
    "Sagar Shelke is a full stack developer with expertise in building modern web applications.",
  keywords: [
    "Sagar Shelke",
    "Full stack developer",
    "Web development",
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Architecture in India",
    "Interior Design",
    "Vaastu Consultancy",
    "Commercial Architecture",
    "Residential Architecture",
  ],
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Sagar Shelke",
    description:
      "Full stack developer with expertise in building modern web applications.",
    url: "https://sarutech24.website",
    siteName: "sagar shelke",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
          <div>{children}</div>
      </body>
    </html>
  );
}