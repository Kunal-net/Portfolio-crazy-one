import type { Metadata } from "next";
import { Inter, Newsreader, Noto_Serif_JP, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: "KUNAL. — AI/ML Engineer & Developer",
  description:
    "Personal portfolio of Kunal Suryavanshi — undergraduate at Newton School of Technology, Bengaluru, exploring machine learning, backend systems, and real-world applications.",
  keywords: [
    "Kunal Suryavanshi",
    "AI/ML Engineer",
    "Machine Learning Portfolio",
    "Software Engineering",
    "Newton School of Technology",
  ],
  authors: [{ name: "Kunal Suryavanshi", url: "https://github.com/Kunal-net" }],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "KUNAL. — Building Intelligent Systems",
    description:
      "Japanese sumi-e inspired portfolio showcasing Kunal Suryavanshi's machine learning and software engineering projects.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KUNAL. — Japanese sumi-e inspired AI/ML engineer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KUNAL. — Building Intelligent Systems",
    description:
      "Personal portfolio of Kunal Suryavanshi showcasing machine learning and backend engineering projects.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${newsreader.variable} ${inter.variable} ${notoSerifJp.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('anim-pending');setTimeout(function(){document.documentElement.classList.remove('anim-pending');},2500);}}catch(e){}",
          }}
        />
      </head>
      <body className="washi-paper-bg text-charcoal antialiased">{children}</body>
    </html>
  );
}
