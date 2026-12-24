"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import styles from "./home.module.css";

const DURATION = 5500;
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduce(cb: () => void) {
    const mq = window.matchMedia(REDUCE_QUERY);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
}

function getReduce() {
    return window.matchMedia(REDUCE_QUERY).matches;
}

const steps = [
    {
        n: "01",
        t: "개발",
        word: "DEVELOP",
        img: "/home/scope-develop.jpg",
        desc: "요구사항 정리부터 회로·기구 설계, 시제품 검토까지 양산을 고려해 개발합니다.",
        items: ["요구사항 정리", "회로 / 기구 설계", "양산성 검토", "시제품 사전 검증"],
        out: "회로도 · 기구 도면 · 시제품",
    },
    {
        n: "02",
        t: "조달",
        word: "SOURCE",
        img: "/home/scope-source.jpg",
        desc: "부품 수급과 대체품 검토로 원가와 납기를 안정적으로 관리합니다.",
        items: ["부품 수급", "대체품 검토", "원가 / 납기 관리"],
        out: "BOM · 대체품 검토표",
    },
    {
        n: "03",
        t: "생산",
        word: "PRODUCE",
        img: "/home/scope-produce.jpg",
        desc: "라인 투입부터 조립·실장까지 공정 기준에 맞춰 생산합니다.",
        items: ["라인 투입", "조립 / 실장(SMD)", "공정 관리"],
        out: "양산 라인 운영 · 공정 기록",
    },
    {
        n: "04",
        t: "검증",
        word: "VERIFY",
        img: "/home/scope-verify.jpg",
        desc: "기능·신뢰성 검사와 불량 분석 결과를 다음 생산에 반영합니다.",
        items: ["공정별 검사 기준", "기능 / 신뢰성 검사", "불량 원인 분석"],
        out: "검사 성적서 · 개선 보고",
    },
    {
        n: "05",
        t: "출하",
        word: "DELIVER",
        img: "/home/scope-deliver.jpg",
        desc: "포장·라벨부터 납품, 이력 관리까지 출하 이후도 관리합니다.",
        items: ["포장 / 라벨", "출하 / 납품", "이력 관리"],
        out: "출하 · 이력 기록",
    },
];

export default function HomeScope() {
    const [idx, setIdx] = useState(0);
    const [playPref, setPlayPref] = useState<boolean | null>(null);
    const [hover, setHover] = useState(false);
    const [inView, setInView] = useState(false);
    const [prog, setProg] = useState(0);
    const sectionRef = useRef<HTMLElement | null>(null);

    // 모션 줄이기 설정이면 자동 전환을 끈 상태로 시작 (재생 버튼으로 켤 수 있음)
    const reduce = useSyncExternalStore(subscribeReduce, getReduce, () => false);
    const playing = playPref ?? !reduce;
    const setPlaying = (fn: (p: boolean) => boolean) => setPlayPref(fn(playing));

    // 화면에 보일 때만 진행
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const running = playing && !hover && inView;

    const progRef = useRef(0);

    useEffect(() => {
        if (!running) return;
        let raf = 0;
        let last = performance.now();
        const tick = (now: number) => {
            const next = progRef.current + (now - last) / DURATION;
            last = now;
            if (next >= 1) {
                progRef.current = 0;
                setIdx((i) => (i + 1) % steps.length);
            } else {
                progRef.current = next;
            }
            setProg(progRef.current);
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [running]);

    const pick = (i: number) => {
        progRef.current = 0;
        setProg(0);
        setIdx(i);
    };

    return (
        <section
            ref={sectionRef}
            className={`${styles.scope} ${reduce ? styles.scopeStill : ""}`}
            aria-label="03 SCOPE 단계 소개"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocus={() => setHover(true)}
            onBlur={() => setHover(false)}
        >
            {steps.map((s, i) => (
                <div
                    key={s.n}
                    aria-hidden="true"
                    className={`${styles.scopeLayer} ${i === idx ? styles.scopeLayerOn : ""}`}
                >
                    <Image src={s.img} alt="" fill sizes="100vw" />
                </div>
            ))}
            <div className={styles.scopeShadeX} aria-hidden="true" />
            <div className={styles.scopeShadeY} aria-hidden="true" />
            {steps.map((s, i) => (
                <div
                    key={s.word}
                    aria-hidden="true"
                    className={`${styles.scopeWord} ${i === idx ? styles.scopeWordOn : ""}`}
                >
                    {s.word}
                </div>
            ))}

            <div className={`${styles.wrap} ${styles.scopeInner}`}>
                <div className={styles.scopeTop}>
                    <div>
                        <div className={`${styles.kicker} ${styles.kickerLight}`}>
                            <b>03</b>
                            <span>SCOPE</span>
                        </div>
                        <h2>개발부터 출하까지, 필요한 구간을 연결합니다.</h2>
                    </div>
                    <div className={styles.chips}>
                        <span>전 과정 일괄</span>
                        <span>개발 · 조달만</span>
                        <span>생산 · 검증만</span>
                        <span>필요한 단계 선택</span>
                    </div>
                </div>

                <div className={styles.scopeStage} aria-live="polite">
                    {steps.map((s, i) => (
                        <div
                            key={s.n}
                            id={`scope-panel-${i}`}
                            role="tabpanel"
                            aria-labelledby={`scope-tab-${i}`}
                            aria-hidden={i !== idx}
                            className={`${styles.scopeText} ${i === idx ? styles.scopeTextOn : ""}`}
                        >
                            <span className={styles.scopeNo}>
                                {s.n} <span>/ 05 · {s.word}</span>
                            </span>
                            <h3>{s.t}</h3>
                            <p>{s.desc}</p>
                            <div className={styles.scopeItems}>
                                {s.items.map((it) => (
                                    <span key={it}>{it}</span>
                                ))}
                            </div>
                            <div className={styles.scopeOut}>
                                <b>결과물</b>
                                <span>{s.out}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.scopeNav}>
                    <div role="tablist" aria-label="단계 선택" className={styles.tabs}>
                        {steps.map((s, i) => {
                            const on = i === idx;
                            const fill = i < idx ? 1 : on ? prog : 0;
                            return (
                                <button
                                    key={s.n}
                                    id={`scope-tab-${i}`}
                                    type="button"
                                    role="tab"
                                    aria-selected={on}
                                    aria-controls={`scope-panel-${i}`}
                                    onClick={() => pick(i)}
                                    className={`${styles.tab} ${on ? styles.tabOn : ""}`}
                                >
                                    <span className={styles.tabTrack}>
                                        <span
                                            className={styles.tabBar}
                                            style={{ transform: `scaleX(${reduce && on ? 1 : fill})` }}
                                        />
                                    </span>
                                    <span className={styles.tabLabel}>
                                        <b>{s.n}</b>{" "}
                                        {s.t}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    <button
                        type="button"
                        className={styles.playBtn}
                        aria-label={playing ? "자동 전환 일시정지" : "자동 전환 재생"}
                        onClick={() => setPlaying((p) => !p)}
                    >
                        {playing ? (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                            </svg>
                        ) : (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M8 5l11 7-11 7V5z" fill="currentColor" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </section>
    );
}
