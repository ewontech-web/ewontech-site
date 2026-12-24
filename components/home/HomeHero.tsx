import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";

const facts = [
    { label: "설립", value: "2003년" },
    { label: "인증", value: "ISO 9001 · 14001" },
    { label: "사업", value: "OEM/ODM 개발·생산" },
    { label: "거점", value: "군포IT밸리" },
];

export default function HomeHero() {
    return (
        <section className={styles.hero}>
            <Image
                src="/home/hero-pcb.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className={styles.heroImg}
            />
            <div className={styles.heroShade} aria-hidden="true" />

            <div className={`${styles.wrap} ${styles.heroInner}`}>
                <div className={styles.heroCopy}>
                    <div className={`${styles.kicker} ${styles.heroKicker}`}>
                        <b>01</b>
                        <span>STATEMENT</span>
                    </div>
                    <h1 className={styles.heroTitle}>
                        전자 제조의 흐름을
                        <br />
                        품질 기준으로 연결합니다.
                    </h1>
                    <p className={styles.heroLead}>
                        설계 검토부터 조달, 생산, 검증, 출하까지 필요한 과정을 안정적으로 관리하는
                        산업 전자제품 OEM/ODM 파트너입니다.
                    </p>
                    <div className={styles.btnRow}>
                        <Link href="/contact" className={styles.btnWhite}>
                            제조 협업 문의 <span aria-hidden="true">→</span>
                        </Link>
                        <Link href="/business" className={styles.btnGhost}>
                            사업분야 보기
                        </Link>
                    </div>
                </div>

                <dl className={styles.heroFacts}>
                    {facts.map((f) => (
                        <div key={f.label}>
                            <dt>{f.label}</dt>
                            <dd>{f.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
