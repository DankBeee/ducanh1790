import type { Metadata } from "next";
import { Inter, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/hooks/useTheme";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lê Đức Anh — Researcher, Educator & Builder of Ideas",
  description:
    "A researcher and educator driven by curiosity, critical thinking, and the pursuit of turning ambitious ideas into reality. Explore the Starry Sea portfolio.",
  keywords: ["researcher", "educator", "IELTS", "Foreign Trade University", "portfolio"],
  openGraph: {
    title: "Lê Đức Anh — Starry Sea Portfolio",
    description: "A cinematic portfolio experience — explore the cosmic ocean.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="tsukuyomi"
      className={`${inter.variable} ${notoSerifJP.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
