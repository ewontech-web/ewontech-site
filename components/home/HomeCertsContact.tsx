import Link from "next/link";
import styles from "./home.module.css";

const certs = [
    {
        no: "ISO 9001",
        name: "품질경영시스템",
        desc: "개발·생산·검증·출하 전 과정의 품질 기준을 체계적으로 관리합니다.",
    },
    {
        no: "ISO 14001",
        name: "환경경영시스템",
        desc: "환경 기준과 운영 프로세스를 기반으로 지속가능한 생산을 지향합니다.",
    },
];

export function HomeCerts() {
    return (
        <section className={styles.certs}>
            <div className={`${styles.wrap} ${styles.certInner}`}>
                <div className={styles.certHead}>
                    <div className={styles.kicker}>
                        <b>06</b>
                        <span>CERTIFICATION</span>
                    </div>
                    <h2 className={styles.h2}>인증 기반으로 신뢰를 만듭니다.</h2>
                    <p>품질과 환경 관리 체계를 국제 인증으로 운영합니다.</p>
                </div>
                <div className={styles.certGrid}>
                    {certs.map((c) => (
                        <div key={c.no} className={styles.certCard}>
                            <span className={styles.certBadge}>ISO</span>
                            <div>
                                <span className={styles.certNo}>{c.no}</span>
                                <h3 className={styles.certName}>{c.name}</h3>
                                <p>{c.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <Link href="/company#company-certs" className={styles.textLink}>
                    인증 상세 보기 →
                </Link>
            </div>
        </section>
    );
}

export function HomeContact() {
    return (
        <section id="contact" className={styles.contact}>
            <div className={styles.wrap}>
                <div className={styles.contactBox}>
                    <div className={`${styles.kicker} ${styles.heroKicker}`}>
                        <b>07</b>
                        <span>CONTACT</span>
                    </div>
                    <h2>무엇을 도와드릴까요?</h2>
                    <p>견적·납기, 개발·조달, 생산·검증 무엇이든 문의주세요.</p>
                    <div className={styles.contactBtns}>
                        <Link href="/contact" className={styles.btnWhite}>
                            문의하기
                        </Link>
                        <a href="tel:0314271243" className={styles.btnGhost}>
                            031-427-1243
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
