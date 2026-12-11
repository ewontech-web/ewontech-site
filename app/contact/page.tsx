// “섹션 배치/간격”만 (그리드, 패딩, 섹션 간격)

import type { Metadata } from "next";
import styles from "./page.module.css";
import { ContactInquirySection, ContactMapSection } from "@/components/contact";
import Container from "@/components/layout/Container";

import PageHero from "../../components/common/PageHero";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "이원테크에 OEM/ODM 제조, 견적·납기, 생산·검증 협업을 문의하세요. 경기도 군포시 군포IT밸리 A-1708, 031-427-1243.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
    return (
        <main className={styles.page}>
            <PageHero
                title="Contact "
                subtitle="고객님의 문의를 기다립니다."
                bgImage="/contact/hero.jpg"
            />


            <section id="form">
                <section className={styles.section}>
                    <Container>
                        <h2 className={styles.sectionTitle}>문의하기</h2>
                    </Container>
                    <ContactInquirySection />
                </section>
            </section>

            <section id="location">
                <section className={styles.section}>
                    <Container>
                        <h2 className={styles.sectionTitle}>LOCATION</h2>
                    </Container>
                    <ContactMapSection />
                </section>
            </section>

            <Footer />
        </main>
    );
}