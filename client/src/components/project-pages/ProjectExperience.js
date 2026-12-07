"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Reveal from "../Reveal";
import SmoothAnchor from "../SmoothAnchor";
import styles from "./ProjectExperience.module.css";

export const PAPER_URL = "https://www.ijert.org/an-augmented-reality-based-indoor-navigation-framework-using-visual-slam-and-dynamic-path-planning-ijertv15is070671";
const RELAY_GITHUB_URL = "https://github.com/anasthottassery/relay";
const MUVV_GITHUB_URL = "https://github.com/anasthottassery/Indoor-Navigation-System";
const stages = [
  { label: "Discover", title: "Find the devices around you.", text: "BLE-assisted discovery is the starting point: identify nearby peers before choosing how to communicate.", code: "BLE / PEER DISCOVERY" },
  { label: "Connect", title: "Bridge different ecosystems.", text: "Platform-specific transports are being explored toward a broader cross-platform framework, starting with Apple operating systems.", code: "WI-FI / TRANSPORT LAYER" },
  { label: "Exchange", title: "Build a shared foundation.", text: "The framework investigates efficient protocols for future file transfer, device communication, and real-time media applications.", code: "PROTOCOL / DATA EXCHANGE" },
];
// Shared corridor geometry keeps the overview and 3D route on the same map.
const CORRIDORS = "M70 240 L170 240 L170 80 L80 80 M170 150 L400 150 L400 240 M330 150 L330 80";
const routes = [
  { name: "Library", path: "M70 240 L170 240 L170 150 L330 150 L330 80", x: 330, y: 80 },
  { name: "Studio", path: "M70 240 L170 240 L170 150 L400 150 L400 240", x: 400, y: 240 },
  { name: "Lab", path: "M70 240 L170 240 L170 80 L80 80", x: 80, y: 80 },
];
function useSceneActivity() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: .1 });
    if (ref.current) observer.observe(ref.current);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return [ref, active];
}
function Scene({ kind, stage, destination }) {
  const [ref, active] = useSceneActivity();
  return <div ref={ref} className={`${styles.scene} ${kind === "relay" ? styles.network : styles.building}`} data-active={active} role="img" aria-label={kind === "relay" ? `Illustrated device network: ${stages[stage].label}` : `Illustrated indoor route from entrance to ${routes[destination].name}`}>
    {kind === "relay" ? <>
      <div className={styles.orbit} /><div className={`${styles.orbit} ${styles.orbitTwo}`} />
      <div className={styles.deviceField}>
        <div className={`${styles.device} ${styles.laptop}`}><span className={styles.deviceScreen}>R<span className={styles.signal} /></span><span className={styles.deviceLabel}>DESKTOP</span></div>
        <div className={`${styles.device} ${styles.phone}`}><span className={styles.deviceScreen}><span className={styles.signal} />r.</span><span className={styles.deviceLabel}>MOBILE</span></div>
        <div className={styles.core}><span>relay</span></div>
      </div>
    </> : <>
      <div className={styles.floor}>
        {[0,1,2,3,4,5].map(i => <div key={i} className={`${styles.room} ${styles[`room${i}`]}`} />)}
        <svg className={styles.route} viewBox="0 0 480 320" aria-hidden="true"><path d={CORRIDORS} fill="none" stroke="#d1c9e8" strokeWidth="3" strokeDasharray="5 7" /><path key={destination} className={styles.routeLine} d={routes[destination].path} fill="none" stroke="#703deb" strokeWidth="7" strokeLinecap="round" /><circle cx="70" cy="240" r="9" fill="#211d36" /><circle cx={routes[destination].x} cy={routes[destination].y} r="12" fill="#703deb" stroke="white" strokeWidth="4" /></svg>
        <span className={styles.floorLabel}>MUvv / SPATIAL MAP</span>
      </div>
      <div className={styles.arPhone} aria-hidden="true"><div className={styles.arCamera}><span className={styles.arMode}>AR / CAMERA VIEW</span><svg viewBox="0 0 180 260"><path d="M0 0 L65 90 L65 160 L0 260 M180 0 L115 90 L115 160 L180 260 M65 90 L115 90 M65 160 L115 160" fill="none" stroke="#9a8ab0" strokeWidth="1.5"/><path className={styles.arGuidance} d={destination === 2 ? "M90 230 L90 140 L55 140 M70 126 L55 140 L70 154" : "M90 230 L90 140 L125 140 M110 126 L125 140 L110 154"} fill="none" stroke="#beff73" strokeWidth="7" strokeLinejoin="round"/><g fill="#e9deff"><circle cx="65" cy="90" r="3"/><circle cx="115" cy="90" r="3"/><circle cx="65" cy="160" r="3"/><circle cx="115" cy="160" r="3"/></g></svg><span className={styles.arDestination}>{routes[destination].name}<small>AR direction overlay</small></span></div></div>
    </>}
  </div>;
}
export default function ProjectExperience({ kind }) {
  const relay = kind === "relay";
  const [stage, setStage] = useState(0);
  const [destination, setDestination] = useState(0);
  return <article className={`${styles.page} ${relay ? styles.relay : styles.muvv}`}>
    <div className={styles.shell}>
      <Reveal><nav className={styles.localNav} aria-label="Project navigation"><Link href="/projects">All projects</Link><span>{relay ? "RELAY / ENGINEERING IN PROGRESS" : "MUVV / SPATIAL COMPUTING"}</span><SmoothAnchor href={relay ? "#architecture" : "#research"}>{relay ? "Architecture" : "The research"}</SmoothAnchor></nav></Reveal>
      <section className={styles.hero}>
        <Reveal><div className={styles.heroCopy}>{relay && <div className={styles.ongoing}>ONGOING PROJECT <span>Apple-platform development in progress</span></div>}<p className={styles.eyebrow}>{relay ? "DEVICES DIFFER. CONNECTION SHOULDN’T." : "A NEW PERSPECTIVE ON WAYFINDING."}</p><h1>{relay ? "relay" : "muvv"}<span className={styles.brandDot}>.</span></h1><h2>{relay ? <>Different devices.<br />Common ground.</> : <>Find your way.<br />Inside.</>}</h2><p className={styles.intro}>{relay ? "Exploring a shared language for nearby devices. A cross-platform communication framework, built from the transport layer up." : "An Android indoor navigation prototype that brings directions into your camera view. From understanding a space to finding your next turn."}</p><div className={styles.actions}><SmoothAnchor className={styles.primary} href={relay ? "#architecture" : "#explore"}>{relay ? "Explore the architecture" : "Explore the route"}</SmoothAnchor><a className={styles.textLink} href={relay ? RELAY_GITHUB_URL : PAPER_URL} target="_blank" rel="noopener noreferrer">{relay ? "View Relay on GitHub" : "Read the published paper"}</a>{relay ? <p className={styles.repoNote}>Private repository · public access planned.</p> : <a className={styles.textLink} href={MUVV_GITHUB_URL} target="_blank" rel="noopener noreferrer">View Muvv on GitHub</a>}</div></div></Reveal>
        <Reveal delay={.08}><div className={styles.visual}><Scene kind={kind} stage={stage} destination={destination} /><div className={styles.sceneInfo}><span className={styles.sceneStatus}>{relay ? stages[stage].code : `ENTRANCE / ${routes[destination].name.toUpperCase()}`}</span><div className={styles.caption}><span>{relay ? "Conceptual network illustration" : "Illustrative AR camera view + spatial map · not a live session"}</span></div></div></div></Reveal>
      </section>
      <div className={styles.strip}>{(relay ? ["Cross-platform", "BLE discovery", "Wi-Fi transport"] : ["Android prototype", "ARCore", "Visual-inertial tracking", "Published research"]).map(text => <span key={text}>{text}</span>)}</div>
      {relay ? <section id="architecture" tabIndex={-1} className={styles.section}><div className={styles.sectionHeading}><p className={styles.eyebrow}>UNDER THE CONNECTION</p><h2>One framework.<br />Three layers of thinking.</h2><p>Connectivity is more than a socket. Relay explores the steps between discovering a nearby peer and exchanging useful data.</p></div><div className={styles.explorer}><div className={styles.tabs} role="group" aria-label="Explore architecture stages">{stages.map((item,i) => <button key={item.label} aria-pressed={stage === i} onClick={() => setStage(i)}>{item.label}</button>)}</div><div className={styles.stageContent} aria-live="polite"><span className={styles.code}>{stages[stage].code}</span><h3>{stages[stage].title}</h3><p>{stages[stage].text}</p></div><div className={styles.pipeline} aria-hidden="true"><span>DISCOVERY</span><b>relay</b><span>PLATFORM TRANSPORTS</span></div></div></section> : <section id="explore" tabIndex={-1} className={styles.section}><div className={styles.sectionHeading}><p className={styles.eyebrow}>A SPACE, MADE READABLE</p><h2>Choose a place.<br />See a path.</h2><p>Switch destinations to explore a simplified route illustration. The project brings this idea into a smartphone camera view.</p></div><div className={styles.explorer}><div className={styles.tabs} role="group" aria-label="Choose illustrative destination">{routes.map((route,i) => <button key={route.name} aria-pressed={destination === i} onClick={() => setDestination(i)}>{route.name}</button>)}</div><div className={styles.miniMap}><svg viewBox="0 0 480 320" role="img" aria-label={`Illustrative path to ${routes[destination].name}`}><path d={CORRIDORS} fill="none" stroke="#d9d1e9" strokeWidth="16" strokeLinecap="round"/><path d={routes[destination].path} fill="none" stroke="#703deb" strokeWidth="5" strokeLinecap="round"/><circle cx="70" cy="240" r="8" fill="#211d36"/><circle cx={routes[destination].x} cy={routes[destination].y} r="10" fill="#703deb"/></svg><p aria-live="polite">Entrance to {routes[destination].name}</p></div><p className={styles.note}>Concept demo with preset paths. No camera access or location data is collected.</p></div></section>}
      {relay && <section className={styles.roadmap}><p className={styles.eyebrow}>CROSS-PLATFORM VISION / CURRENT REALITY</p><h2>Starting with Apple.<br />Thinking beyond one ecosystem.</h2><div className={styles.platforms}><div><span>IN DEVELOPMENT</span><h3>Apple operating systems</h3><p>The current engineering focus. Work is ongoing; this is not a claim of a completed release.</p></div><div><span>PLANNED</span><h3>Android · Windows · Linux</h3><p>Intended future platforms. Implementation and compatibility still need to be explored and validated.</p></div><div><span>EXPLORATORY</span><h3>TV operating systems</h3><p>An idea to investigate. Platform restrictions and feasibility have not yet been researched; support is not confirmed.</p></div></div></section>}
      <section className={styles.editorial}><p className={styles.eyebrow}>{relay ? "THE ENGINEERING QUESTION" : "THE IMPLEMENTATION"}</p><h2>{relay ? "How do you connect devices that weren’t built to talk?" : "A familiar device. A different way to see."}</h2><div className={styles.columns}><p>{relay ? "Relay investigates interoperability across platform boundaries, with modular networking and platform-specific transports. The focus is a foundation that can support multiple communication experiences." : "The portfolio implementation combines Kotlin and Jetpack Compose with ARCore, OpenGL ES, and local persistence. Navigation graphs are represented in JSON, with Room and SQLite supporting the Android application."}</p><div><h3>{relay ? "Current scope" : "Built with"}</h3><p>{relay ? "An ongoing framework exploration. File transfer and real-time media are future application areas, not claims of shipped features. No latency benchmark is published here." : "Kotlin / Jetpack Compose / ARCore / OpenGL ES / Room / SQLite"}</p>{relay && <p className={styles.stack}>C/C++ / Swift / Kotlin / BLE / Wi-Fi / Multipeer Connectivity</p>}</div></div></section>
      {!relay && <section id="research" tabIndex={-1} className={styles.research}><p className={styles.eyebrow}>FROM PROTOTYPE TO PUBLICATION</p><h2>Grounded in research.<br />Open to exploration.</h2><p>The published framework combines visual-inertial SLAM, a graph of indoor locations, A* path planning, and AR guidance. It describes recalculating paths when users deviate and testing at MEA Engineering College’s CSE department.</p><div className={styles.columns}><div><h3>What the paper reports</h3><p>Initial tests describe stable tracking and responsive route visualization. These are qualitative findings, not a published accuracy or latency benchmark.</p></div><div><h3>Where the boundaries are</h3><p>The approach requires an AR-compatible device and is sensitive to low light. Multi-floor and accessibility-aware routing are discussed as future extensions.</p></div></div><a href={PAPER_URL} target="_blank" rel="noopener noreferrer" className={styles.paperLink}>An Augmented Reality-Based Indoor Navigation Framework Using Visual SLAM and Dynamic Path Planning</a><p className={styles.note}>IJERT · Volume 15, Issue 07 · First online 5 August 2026<br />Nihla C, Jitha K, Neethu Dominic, Misahab Velakkath, Muhammed Anas T, Hamdan Fariz AT.</p></section>}
      <footer className={styles.footer}><div><p className={styles.eyebrow}>KEEP EXPLORING</p><h2>{relay ? "From connections\nto directions." : "From spaces\nto systems."}</h2></div><Link className={styles.primary} href={relay ? "/projects/muvv" : "/projects/relay"}>{relay ? "Discover Muvv" : "Discover Relay"}</Link><Link href="/projects">All projects</Link></footer>
    </div>
  </article>;
}
