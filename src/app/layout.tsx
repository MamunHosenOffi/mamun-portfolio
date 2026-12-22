import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { readPortfolioBundle } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com";

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await readPortfolioBundle();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${profile.name} — ${profile.identity}`,
      template: `%s | ${profile.name}`,
    },
    description: profile.description,
    openGraph: {
      title: `${profile.name} — ${profile.identity}`,
      description: profile.description,
      url: siteUrl,
      siteName: `${profile.name} Portfolio`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.name} — ${profile.identity}`,
      description: profile.description,
    },
  };
}

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await readPortfolioBundle();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-white font-sans text-[#0b1320] antialiased transition-colors duration-200 dark:bg-[#020617] dark:text-[#f1f5f9]">
        <ThemeProvider>
          <ScrollProgress />
          <Navbar profileData={profile} />
          <main>{children}</main>
          <Footer profileData={profile} />
        </ThemeProvider>
      </body>
    </html>
  );
}
