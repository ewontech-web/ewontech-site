"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";

// 수행 범위 태그는 공개 자료(이원테크 사업분야, 제온 홈페이지)에 적힌 범위만 넣었습니다.
const cases = [
    {
        img: "/home/dev/load-limiter.jpg",
        badge: "협력 개발",
        field: "산업 안전 · with ZEuON",
        title: "IIoT 로드리미터",
        desc: "크레인·호이스트 등 양중기 과부하방지장치",
        tags: ["ZEuON 개발", "군포 생산 연계", "조립 · 시험"],
        result: "✓ KCs 양산체계 심사 승인 (2025.09)",
    },
    {
        img: "/home/dev/gateway.jpg",
        badge: "협력 개발",
        field: "산업 IoT · with ZEuON",
        title: "무선 Gateway · 송수신기",
        desc: "센서·계측기 데이터를 모아 서버와 운영 화면으로 전송",
        tags: ["ZEuON 개발", "군포 생산 연계", "조립 · 시험"],
        result: "✓ ZEuON 제품 생산 협업",
    },
    {
        img: "/business/cat-2.jpg",
        badge: "OEM 개발",
        field: "생활가전",
        title: "차량용 공기청정기",
        desc: "고객사 브랜드(스파디오) 제품 개발 및 OEM 생산",
        tags: ["제품 개발", "자재 구매", "OEM 생산"],
        result: "✓ OEM 양산 납품",
    },
    {
        img: "/business/cat-3.jpg",
        badge: "OEM 개발",
        field: "의료 · 헬스케어",
        title: "의료용 저주파 치료기",
        desc: "저주파 치료기 · 치과기 개발 및 OEM 생산",
        tags: ["제품 개발", "OEM 생산"],
        result: "✓ OEM 양산 납품",
    },
];

export default function HomeDevelopment() {
    const trackRef = useRef<HTMLUListElement | null>(null);
    const [progress, setProgress] = useState(0);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    const update = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        const visible = el.clientWidth / el.scrollWidth;
        const ratio = max > 0 ? el.scrollLeft / max : 1;
        setProgress(Math.min(1, visible + (1 - visible) * ratio));
        setAtStart(el.scrollLeft <= 4);
        setAtEnd(el.scrollLeft >= max - 4);
    }, []);

    useEffect(() => {
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [update]);

    const go = (dir: 1 | -1) => {
        const el = trackRef.current;
        if (!el) return;
        const card = el.querySelector("li");
        const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
        el.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    return (
        <section id="dev" className={styles.dev}>
            <div className={`${styles.wrap} ${styles.devInner}`}>
                <div className={styles.secHead}>
                    <div className={`${styles.secHeadText} ${styles.devHead}`}>
                        <div className={`${styles.kicker} ${styles.kickerLight}`}>
                            <b>05</b>
                            <span>DEVELOPMENT</span>
                        </div>
                        <h2 className={styles.h2}>
                            개발부터 양산까지,
                            <br />
                            함께 만듭니다.
                        </h2>
                        <p className={styles.lead}>
                            고객사 OEM 개발부터 협력사 ZEuON(제온)과의 개발·생산 협업까지, 설계 검토와 부품
                            조달, 양산 전환을 함께 수행합니다.
                        </p>
                    </div>
                    <Link href="/business" className={styles.btnOutline}>
                        사업분야 자세히 보기 →
                    </Link>
                </div>

                <div>
                    <ul ref={trackRef} className={styles.devTrack} onScroll={update} aria-label="개발 사례">
                        {cases.map((c) => (
                            <li key={c.title} className={styles.devCard}>
                                <div className={styles.devImg}>
                                    <Image src={c.img} alt={c.title} fill sizes="(max-width: 560px) 84vw, 372px" />
                                </div>
                                <div className={styles.devBody}>
                                    <div className={styles.devMeta}>
                                        <span className={styles.devBadge}>{c.badge}</span>
                                        <span className={styles.devField}>{c.field}</span>
                                    </div>
                                    <div>
                                        <h3>{c.title}</h3>
                                        <p className={styles.devDesc}>{c.desc}</p>
                                    </div>
                                    <div className={styles.devTags}>
                                        {c.tags.map((t) => (
                                            <span key={t}>{t}</span>
                                        ))}
                                    </div>
                                    <div className={styles.devResult}>{c.result}</div>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className={styles.devControls}>
                        <div className={styles.devProgress} aria-hidden="true">
                            <span style={{ width: `${Math.round(progress * 100)}%` }} />
                        </div>
                        <div className={styles.arrows}>
                            <button
                                type="button"
                                className={styles.arrowBtn}
                                aria-label="이전 사례"
                                onClick={() => go(-1)}
                                disabled={atStart}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                className={styles.arrowBtn}
                                aria-label="다음 사례"
                                onClick={() => go(1)}
                                disabled={atEnd}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div className={styles.devPoints}>
                    <div>
                        <strong>회로 · 기구 개발</strong>
                        <span>요구사항 정리부터 시제품 검토까지</span>
                    </div>
                    <div>
                        <strong>부품 조달 · 대체품 검토</strong>
                        <span>수급 안정성과 원가·납기 관리</span>
                    </div>
                    <div>
                        <strong>양산 전환</strong>
                        <span>군포 생산 거점 기반 위탁 생산</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
