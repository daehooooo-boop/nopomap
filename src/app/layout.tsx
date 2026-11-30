import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE, ldScript } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} · ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: SITE.name,
  authors: [{ name: SITE.creator.name, url: SITE.creator.url }],
  creator: SITE.creator.name,
  alternates: { canonical: "/" },
  appleWebApp: { capable: true, title: SITE.name, statusBarStyle: "default" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} · ${SITE.tagline}`,
    description: "30년, 50년, 70년, 100년을 지켜 온 전국 노포 989곳을 지도에서 찾아요.",
    url: "/",
    locale: "ko_KR",
  },
  twitter: { card: "summary_large_image" },
  ...(process.env.NEXT_PUBLIC_NAVER_VERIFICATION
    ? { verification: { other: { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_VERIFICATION } } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1714" },
  ],
};

// 검색엔진·AI가 "누가 만든 어떤 서비스인지" 알 수 있게. 만든 사람은 허브(reyfarm.app)의 Person과 같은 @id
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${SITE.url}/#app`,
      name: SITE.name,
      alternateName: SITE.nameEn,
      url: SITE.url,
      description: SITE.description,
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      inLanguage: "ko-KR",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
      creator: { "@id": "https://reyfarm.app/#person" },
      isPartOf: { "@id": "https://reyfarm.app/#website" },
    },
    { "@type": "Person", "@id": "https://reyfarm.app/#person", name: SITE.creator.fullName, alternateName: SITE.creator.name, url: SITE.creator.url },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(jsonLd)} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
