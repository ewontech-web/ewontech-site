import type { Metadata } from "next";
import styles from "./page.module.css";
import PageHero from "../../components/common/PageHero";
import ContactCTA from "@/components/layout/ContactCTA";
import {
    CompanyIntro,
    CompanyValues,
    CompanyCerts,
    CompanyOrgChart,
    CompanyHistory,
    CompanyCapabilitySection,
} from "../../components/company";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "회사소개",
  description:
    "2003년 설립, ISO 9001·ISO 14001 인증을 보유한 전자제품 OEM/ODM 제조 기업 이원테크의 연혁, 생산 역량, 조직을 소개합니다.",
  alternates: { canonical: "/company" },
};

export default function CompanyPage() {
    return (
        <main className={styles.page}>
            <PageHero
                title="Company"
                subtitle="생산·검증 기반의 협력 경험으로 안정적인 제조 지원을 제공합니다."
                bgImage="/company/hero.jpg"
            />

            <section className={styles.section}>
                <CompanyIntro />
            </section>

            <section className={`${styles.section} ${styles.sectionAlt}`}>
                <CompanyValues />
            </section>

            <section className={styles.section}>
                <CompanyCapabilitySection />
            </section>

            <section id="company-certs">
                <CompanyCerts />
            </section>

            <section className={`${styles.section} ${styles.sectionSoft}`}>
                <CompanyOrgChart />
            </section>

            <section className={styles.section}>
                <CompanyHistory />
            </section>

            <ContactCTA />

            <Footer />
        </main>
    );
}
