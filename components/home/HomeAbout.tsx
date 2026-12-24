import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";

const mottos = [
    { no: "01", title: "기본에 충실하자", desc: "작은 약속부터 지켜 신뢰를 쌓습니다." },
    { no: "02", title: "함께 미래를 준비하자", desc: "지속 가능한 협업을 위해 개선을 멈추지 않습니다." },
    { no: "03", title: "불량률 ZERO에 가까운 품질관리", desc: "품질 기준을 명확히 하고 납기 안정성을 지향합니다." },
];

export default function HomeAbout() {
    return (
        <section className={styles.about}>
            <div className={`${styles.wrap} ${styles.aboutInner}`}>
                <div className={styles.aboutHead}>
                    <div className={styles.kicker}>
                        <b>02</b>
                        <span>ABOUT</span>
                    </div>
                    <h2 className={styles.aboutTitle}>
                        기본을 지켜
                        <br />
                        신뢰를 만듭니다.
                    </h2>
                    <p className={styles.aboutLead}>
                        (주)이원테크는 제조 협력 경험을 바탕으로 품질 관리와 납기 대응을 지원하며, 단순
                        OEM을 넘어 SMD 라인과 생산 인력 기반의 일괄 생산 체계를 구축합니다.
                    </p>
                </div>

                <div className={styles.aboutPhoto}>
                    <Image
                        src="/company/cap-1.jpg"
                        alt="이원테크 생산 라인"
                        fill
                        sizes="(max-width: 1248px) 100vw, 1200px"
                    />
                    <div className={styles.aboutPhotoShade} aria-hidden="true" />
                    <div className={styles.aboutPhotoText}>
                        <strong>
                            2003년부터, 군포에서
                            <br />
                            전자제품을 만들어 왔습니다.
                        </strong>
                        <Link href="/company" className={styles.pillWhite}>
                            회사소개 보기 →
                        </Link>
                    </div>
                </div>

                <div className={styles.motto}>
                    <div className={styles.mottoHead}>
                        <span>사훈</span>
                        <span>기본을 지켜 신뢰를 만든다.</span>
                    </div>
                    <ul className={styles.mottoGrid}>
                        {mottos.map((m) => (
                            <li key={m.no}>
                                <span>{m.no}</span>
                                <strong>{m.title}</strong>
                                <span>{m.desc}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
