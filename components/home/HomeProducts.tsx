import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";

const cats = [
    { img: "/business/cat-1.jpg", title: "통신·보안 시스템", line: "소방·출입통제 통신 시스템 OEM 생산" },
    { img: "/business/cat-2.jpg", title: "공기·위생 가전", line: "공기청정기 · 살균기 ASSY 및 양산" },
    { img: "/business/cat-3.jpg", title: "의료·헬스케어", line: "치료기 조립 · 검사 및 양산" },
    { img: "/business/cat-4.jpg", title: "뷰티·웰니스", line: "미용·마사지기 OEM/ODM" },
    { img: "/business/cat-5.jpg", title: "PCB/전자 제조", line: "POWER·LED PCB ASSY 생산" },
    { img: "/business/cat-6.jpg", title: "자동차 전장·산업 조립", line: "전장 ASSY 및 완제품 조립·납품" },
];

export default function HomeProducts() {
    return (
        <section className={styles.products}>
            <div className={`${styles.wrap} ${styles.secInner}`}>
                <div className={styles.secHead}>
                    <div className={styles.secHeadText}>
                        <div className={styles.kicker}>
                            <b>04</b>
                            <span>PRODUCTS</span>
                        </div>
                        <h2 className={styles.h2}>다양한 산업의 제품을 생산해 왔습니다.</h2>
                        <p className={styles.lead}>
                            통신·가전·의료부터 자동차 전장까지, 제품군에 맞는 공정으로 대응합니다.
                        </p>
                    </div>
                    <Link href="/business" className={styles.textLink}>
                        사업분야 전체 보기 →
                    </Link>
                </div>

                <div className={styles.productGrid}>
                    {cats.map((c) => (
                        <Link key={c.title} href="/business" className={styles.productCard}>
                            <div className={styles.productImg}>
                                <Image
                                    src={c.img}
                                    alt={c.title}
                                    fill
                                    sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 384px"
                                />
                            </div>
                            <div>
                                <strong>{c.title}</strong>
                                <span>{c.line}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
