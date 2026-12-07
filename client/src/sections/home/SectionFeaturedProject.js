"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import styles from "./HomeWork.module.css";

export default function SectionFeaturedProject() {
  const visualRef = useRef(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    let visible = false;
    const update = () => setAnimate(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.15 });
    if (visualRef.current) observer.observe(visualRef.current);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return <div className={styles.work}>
    <section className={styles.feature} aria-labelledby="featured-heading">
      <Reveal><div className={styles.topline}><span>IN DEVELOPMENT / SELECTED WORK</span><span className={styles.status}>Ongoing project</span></div></Reveal>
      <div className={styles.featureGrid}>
        <Reveal><h2 id="featured-heading">Relay<span>.</span></h2><p className={styles.statement}>Different devices.<br />One shared ambition.</p><p className={styles.description}>A cross-platform communication framework exploring nearby discovery and device-to-device connectivity. Starting with Apple operating systems, with a broader platform roadmap ahead.</p><Link className={styles.primary} href="/projects/relay">Explore Relay</Link></Reveal>
        <Reveal><div className={styles.visual}>
          <div ref={visualRef} className={`${styles.scene} ${animate ? styles.playing : ""}`} role="img" aria-label="Relay concept: a laptop and phone sharing a connection">
            <div className={styles.orbit}/><div className={styles.orbitInner}/>
            <div className={styles.desktop}><div className={styles.screen}><span className={styles.deviceBar}>RELAY <i/></span><div className={styles.transferIcon}>↗</div><span className={styles.screenTitle}>A shared connection.</span><div className={styles.transferTrack}/><span className={styles.deviceMeta}>NEARBY / CONNECTED</span></div><div className={styles.stand}/></div>
            <div className={styles.phone}><div className={styles.screen}><span className={styles.phoneNotch}/><span className={styles.phoneMark}>r.</span><span className={styles.phoneSignal}>↗</span><span className={styles.deviceMeta}>IN SYNC</span></div></div>
            <div className={styles.connection}><span/><span/><span/><span/></div>
            <span className={styles.sceneLabel}>ONE CONNECTION. MORE POSSIBILITIES.</span>
          </div>
          <p className={styles.caption}>Discovery / Connection / Exchange · Concept illustration</p>
        </div></Reveal>
      </div>
      <div className={styles.footline}><span>C/C++ · Swift · Kotlin</span><span>BLE discovery / Wi-Fi transport</span><Link href="/projects">Browse all work</Link></div>
    </section>
    <section className={styles.publication} aria-labelledby="publication-heading">
      <Reveal><div className={styles.researchMeta}><span className={styles.kicker}>PUBLISHED RESEARCH</span><span>IJERT / 2026</span></div></Reveal>
      <div className={styles.researchGrid}>
        <Reveal><div className={styles.researchIntro}><span className={styles.researchName}>Muvv<span>↗</span></span><h2 id="publication-heading">A new perspective<br/>on finding your way.</h2><p className={styles.abstract}>What happens when navigation moves indoors? Exploring visual SLAM, dynamic path planning, and AR guidance beyond GPS.</p><div className={styles.publicationLinks}><Link href="/projects/muvv">Explore Muvv <span aria-hidden="true">↗</span></Link><a href="https://www.ijert.org/an-augmented-reality-based-indoor-navigation-framework-using-visual-slam-and-dynamic-path-planning-ijertv15is070671" target="_blank" rel="noopener noreferrer">Read the paper <span aria-hidden="true">↗</span></a></div></div></Reveal>
        <Reveal><div className={styles.researchMap} aria-hidden="true"><div className={styles.mapCaption}><span>FROM POSITION</span><span>TO DIRECTION</span></div><svg viewBox="0 0 440 240" fill="none"><path d="M25 35H135V85H230V30H405V120H345V210H230V160H135V210H25Z M25 120H95 M290 30V85 M345 120H290 M230 160V110" stroke="#d1d1d1" strokeWidth="1.5"/><path d="M60 170H100V120H180V120H270V70H365" stroke="#ddd" strokeWidth="22" strokeLinejoin="round"/><path d="M60 170H100V120H270V70H365" stroke="#222" strokeWidth="2" strokeDasharray="5 6" strokeLinejoin="round"/><circle cx="60" cy="170" r="7" fill="#111"/><circle cx="60" cy="170" r="16" stroke="#aaa"/><path d="m355 61 12 9-12 9" stroke="#111" strokeWidth="2"/></svg><div className={styles.mapFooter}><span>01 — LOCALISE</span><span>02 — PLAN</span><span>03 — GUIDE</span></div></div></Reveal>
      </div>
      <div className={styles.researchFoot}><p>An Augmented Reality Based Indoor Navigation Framework Using Visual SLAM and Dynamic Path Planning</p><span>Co-authored · Volume 15, Issue 07</span></div>
    </section>
  </div>;
}
