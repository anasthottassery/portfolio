"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./ProjectArt.module.css";
const kinds = { Relay: "relay", Muvv: "muvv", "Royal Gold Algo": "market", "Fake News Detection": "news" };
export default function ProjectArt({ title }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const kind = kinds[title] || "news";
  useEffect(() => {
    let inView = false;
    const update = () => setActive(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { threshold: .1 });
    if (ref.current) observer.observe(ref.current);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return <div ref={ref} aria-hidden="true" className={`${styles.art} ${styles[kind]} ${active ? styles.active : ""}`}>
    <div className={styles.stage}>
      {kind === "relay" && <><div className={styles.ring}/><div className={styles.device}><span>RELAY</span><strong>↗</strong><i/></div><div className={styles.mobile}><span>r.</span><i/></div><div className={styles.node}>↗</div></>}
      {kind === "muvv" && <><div className={styles.floor}><div/><div/><div/><svg viewBox="0 0 260 160"><path d="M30 125H115V65H220" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="7 5"/><circle cx="30" cy="125" r="8" fill="currentColor"/><path d="m207 53 15 12-15 12" fill="none" stroke="currentColor" strokeWidth="5"/></svg></div><div className={styles.pin}>↗</div></>}
      {kind === "market" && <><div className={styles.chart}><span>MARKET OVERVIEW</span><div className={styles.bars}>{[30,55,42,78,65,105].map((height,i)=><i key={i} style={{height,animationDelay:`${i * -.4}s`}}/>)}</div><div className={styles.chartRule}/></div><div className={styles.coin}>↗</div></>}
      {kind === "news" && <><div className={styles.sheetBack}/><div className={styles.sheet}><span>ARTICLE ANALYSIS</span><div className={styles.textLines}><i/><i/><i/><i/></div><div className={styles.scan}/><strong>TF–IDF</strong></div><div className={styles.classifier}>0 / 1</div></>}
    </div>
    <span className={styles.caption}>CONCEPT / {title.toUpperCase()}</span>
  </div>;
}
