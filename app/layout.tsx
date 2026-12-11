import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";

const SITE_URL = "https://www.ewontech.kr";
const SITE_NAME = "이원테크";
const DESCRIPTION =
  "산업 전자제품 OEM/ODM 개발·생산 파트너 이원테크. 설계 검토부터 부품 조달, PCB ASSY, 조립·검사, 출하까지 ISO 9001·14001 기반으로 관리합니다.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "이원테크 | 전자제품 OEM/ODM 개발·생산",
    template: "%s | 이원테크",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "이원테크",
    "EwonTech",
    "OEM",
    "ODM",
    "전자제품 제조",
    "PCB ASSY",
    "전자 조립",
    "군포",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "이원테크 | 전자제품 OEM/ODM 개발·생산",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "이원테크 | 전자제품 OEM/ODM 개발·생산",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
  verification: {
    google: "ndSXlpClYrZtRoQRjPmXevM2Ardzp-5XwVJqFUFM7Wg",
    other: {
      "naver-site-verification": "2e81d643344714e2f9766f685b6c3221493b8860",
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "(주)이원테크",
  alternateName: ["이원테크", "EwonTech"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  email: "ewontec@gmail.com",
  telephone: "+82-31-427-1243",
  foundingDate: "2003-12",
  address: {
    "@type": "PostalAddress",
    streetAddress: "고산로 148번길 17 A-1708 (당정동, 군포IT밸리)",
    addressLocality: "군포시",
    addressRegion: "경기도",
    addressCountry: "KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white text-neutral-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        {children}
      </body>
    </html>
  );
}
