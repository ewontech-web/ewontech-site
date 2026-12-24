"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { PointerEvent } from "react";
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

const AUTO_INTERVAL = 5000;
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduce(callback: () => void) {
    const media = window.matchMedia(REDUCE_QUERY);
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
}

function getReduce() {
    return window.matchMedia(REDUCE_QUERY).matches;
}

export default function HomeDevelopment() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const trackRef = useRef<HTMLUListElement | null>(null);
    const dragRef = useRef<{ pointerId: number; x: number; left: number } | null>(null);
    const lastInteractionRef = useRef(0);
    const [inView, setInView] = useState(false);
    const reduce = useSyncExternalStore(subscribeReduce, getReduce, () => false);

    const getStep = (el: HTMLUListElement) => {
        const cards = el.querySelectorAll("li");
        return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
    };

    const markInteraction = () => {
        lastInteractionRef.current = Date.now();
    };

    const update = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        const cards = el.querySelectorAll("li");
        if (cards.length < cases.length + 1) return;
        const cycle = cards[cases.length].offsetLeft - cards[0].offsetLeft;
        if (cycle <= 0) return;

        if (!dragRef.current && el.scrollLeft >= cycle - 2) {
            el.scrollTo({ left: el.scrollLeft % cycle, behavior: "instant" });
        }
    }, []);

    useEffect(() => {
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [update]);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.1 }
        );
        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (reduce || !inView) return;
        const timer = window.setInterval(() => {
            const el = trackRef.current;
            if (!el || document.hidden || dragRef.current) return;
            if (Date.now() - lastInteractionRef.current < AUTO_INTERVAL) return;
            const cards = el.querySelectorAll("li");
            const step = getStep(el);
            if (!step || cards.length < cases.length + 1) return;
            const cycle = cards[cases.length].offsetLeft - cards[0].offsetLeft;
            const next = Math.min(cycle, (Math.floor(el.scrollLeft / step + 0.02) + 1) * step);
            el.scrollTo({ left: next, behavior: "smooth" });
        }, AUTO_INTERVAL);
        return () => window.clearInterval(timer);
    }, [inView, reduce]);

    const startDrag = (event: PointerEvent<HTMLUListElement>) => {
        markInteraction();
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        const el = event.currentTarget;
        dragRef.current = { pointerId: event.pointerId, x: event.clientX, left: el.scrollLeft };
        el.style.scrollBehavior = "auto";
        el.style.scrollSnapType = "none";
        el.style.userSelect = "none";
        el.setPointerCapture(event.pointerId);
    };

    const moveDrag = (event: PointerEvent<HTMLUListElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        markInteraction();
        event.currentTarget.scrollLeft = drag.left - (event.clientX - drag.x);
    };

    const endDrag = (event: PointerEvent<HTMLUListElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        const el = event.currentTarget;
        dragRef.current = null;
        el.style.scrollBehavior = "";
        el.style.scrollSnapType = "";
        el.style.userSelect = "";
        if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
        markInteraction();
        const step = getStep(el);
        if (step) el.scrollTo({ left: Math.round(el.scrollLeft / step) * step, behavior: "smooth" });
    };

    return (
        <section id="dev" ref={sectionRef} className={styles.dev}>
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
                    <ul
                        ref={trackRef}
                        className={styles.devTrack}
                        onScroll={update}
                        onPointerDown={startDrag}
                        onPointerMove={moveDrag}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        onWheel={(event) => {
                            if (event.deltaX !== 0 || event.shiftKey) markInteraction();
                        }}
                        onKeyDown={(event) => {
                            if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
                                markInteraction();
                            }
                        }}
                        aria-label="개발 사례"
                        tabIndex={0}
                    >
                        {[...cases, ...cases].map((c, index) => (
                            <li
                                key={`${c.title}-${index}`}
                                className={styles.devCard}
                                aria-hidden={index >= cases.length ? "true" : undefined}
                            >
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
