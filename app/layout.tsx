import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter } from "@/components/site";
export const metadata: Metadata = { title: "Sagar A. Shelke | Full-Stack Developer", description: "Portfolio of Sagar A. Shelke — full-stack developer specializing in React, Next.js, Node.js and automation.", manifest: "/manifest.json", metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com"), openGraph: { title: "Sagar A. Shelke | Full-Stack Developer", description: "Web experiences and automations built with care.", type: "website" } };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en" suppressHydrationWarning><body><SiteHeader/><main>{children}</main><SiteFooter/></body></html> }
