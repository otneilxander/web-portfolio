import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteNav } from "@/components/portfolio/site-nav";
import { profile } from "@/content/portfolio";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: profile.name, template: `%s | ${profile.name}` },
  description: `${profile.name}, software engineer based in ${profile.location}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body>
        <div className="mx-auto max-w-column px-5 pt-16 pb-32 sm:box-content sm:pt-24">
          <main>{children}</main>
          <SiteFooter />
        </div>
        <SiteNav />
      </body>
    </html>
  );
}
