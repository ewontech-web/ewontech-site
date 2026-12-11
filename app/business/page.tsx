import type { Metadata } from "next";
import { BusinessAreas, ProcessStrip, ProductionShowcase } from "@/components/business";
import styles from "./page.module.css";

import ContactCTA from "@/components/layout/ContactCTA";
import PageHero from "@/components/common/PageHero";
import Container from "@/components/layout/Container";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/common/Reveal"; // ✅ 추가

export const metadata: Metadata = {
  title: "사업분야",
  description:
    "통신·보안 시스템, 공기·위생 가전, 의료·헬스케어, PCB ASSY, 자동차 전장 등 이원테크의 OEM/ODM 생산 품목과 제조 프로세스.",
  alternates: { canonical: "/business" },
};

export default function BusinessPage() {
    return (
        <main className={styles.main}>
            <PageHero
                title="Business"
                subtitle="이원테크는 전자 제조 기반의 OEM/ODM 및 양산 지원을 제공합니다."
                bgImage="/company/hero.jpg"
            />

            <section className={styles.section}>
                <Container>
                    <Reveal>
                        <BusinessAreas />
                    </Reveal>
                </Container>
            </section>

            <section className={styles.section}>
                <Container>
                    <Reveal>
                        <ProductionShowcase />
                    </Reveal>
                </Container>
            </section>

            <section className={`${styles.section} ${styles.muted}`}>
                <Container>
                    <Reveal>
                        <ProcessStrip />
                    </Reveal>
                </Container>
            </section>

            <ContactCTA />
            <Footer />
        </main>
    );
}