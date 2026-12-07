"use client";
import { useEffect, useRef, useState } from "react";
import { Box, Container, Skeleton, Tooltip } from "@mui/material";
import Reveal from "@/components/Reveal";
import { normalizeActivity } from "@/lib/activityData.mjs";
import { homeSectionStyle } from "./sectionStyle";
import styles from "./Activity.module.css";

const sources = [
  { kind: "github", name: "GitHub", user: "anasthottassery", label: "Contributions", unit: "contributions", description: "Building & collaborating", profile: "https://github.com/anasthottassery", endpoint: "https://github-contributions-api.jogruber.de/v4/anasthottassery?y=last" },
  { kind: "leetcode", name: "LeetCode", user: "mohdanast", label: "Submissions", unit: "submissions", description: "Practising & problem solving", profile: "https://leetcode.com/u/mohdanast/", endpoint: "https://leetcode-api-faisalshohag.vercel.app/mohdanast" },
];
const colors = ["#ebebeb", "#b5b5b5", "#7e7e7e", "#444", "#111"];
const dateLabel = value => new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
function useActivity(source) {
  const [data, setData] = useState(null), [error, setError] = useState(false), [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let inFlight = false, timeout, lastAttempt = 0;
    const refresh = async () => {
      if (inFlight || document.hidden) return;
      inFlight = true; lastAttempt = Date.now();
      const request = new AbortController(), cancel = () => request.abort();
      controller.signal.addEventListener("abort", cancel, { once: true });
      timeout = setTimeout(cancel, 20000);
      try {
        const response = await fetch(source.endpoint, { signal: request.signal, credentials: "omit" });
        if (!response.ok) throw new Error("Activity unavailable");
        const parsed = normalizeActivity(source.kind, await response.json());
        if (!controller.signal.aborted) { setData(parsed); setError(false); }
      } catch { if (!controller.signal.aborted) setError(true); }
      finally { clearTimeout(timeout); controller.signal.removeEventListener("abort", cancel); inFlight = false; }
    };
    refresh();
    const interval = setInterval(refresh, 15 * 60 * 1000);
    const visible = () => { if (!document.hidden && Date.now() - lastAttempt > 60000) refresh(); };
    document.addEventListener("visibilitychange", visible);
    return () => { controller.abort(); clearTimeout(timeout); clearInterval(interval); document.removeEventListener("visibilitychange", visible); };
  }, [source, retry]);
  return { data, error, reload: () => { setError(false); setRetry(value => value + 1); } };
}
function Calendar({ source, data }) {
  const ref = useRef(null), positioned = useRef(false);
  useEffect(() => {
    if (ref.current && !positioned.current) { ref.current.scrollLeft = ref.current.scrollWidth; positioned.current = true; }
  }, [data]);
  return <div ref={ref} className={styles.scroll} data-lenis-prevent-horizontal tabIndex={0} role="region" aria-label={`${source.name} activity calendar; scroll horizontally to see all dates`}>
    <div className={styles.months} aria-hidden="true">{Array.from({ length: Math.ceil(data.days.length / 7) }, (_, week) => {
      const day = data.days.slice(week * 7, week * 7 + 7).find(day => day && (day.date.endsWith("-01") || week === 0));
      return <span key={week}>{day ? new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }) : ""}</span>;
    })}</div>
    <div className={styles.cells}>{data.days.map((day,i) => day ? <Tooltip key={day.date} title={`${dateLabel(day.date)}: ${day.count} ${source.unit}`} arrow describeChild><span className={styles.cell} tabIndex={day.count ? 0 : undefined} aria-label={`${dateLabel(day.date)}: ${day.count} ${source.unit}`} style={{ background: colors[day.level] }}/></Tooltip> : <span key={`empty-${i}`} />)}</div>
  </div>;
}
function ActivityRow({ source, index }) {
  const { data, error, reload } = useActivity(source);
  return <Reveal><article className={styles.row} aria-labelledby={`${source.kind}-title`}>
    <div className={styles.identity}><p className={styles.index}>0{index + 1} / {source.description}</p><h3 id={`${source.kind}-title`}>{source.name}</h3><a className={styles.profile} href={source.profile} target="_blank" rel="noopener noreferrer" aria-label={`View ${source.name} profile`}>@{source.user}<span aria-hidden="true">↗</span></a><div className={styles.stats}>
      <div><strong>{data ? data.total.toLocaleString("en-GB") : error ? "—" : <Skeleton width={70} />}</strong><span>{source.label}</span></div><div><strong>{data ? data.active : error ? "—" : <Skeleton width={45}/>}</strong><span>Active days</span></div>
    </div></div>
    <div className={styles.activity}><div className={styles.period}><span>PAST 365 DAYS</span><span>{data ? `Through ${dateLabel(data.end)}` : "Automatic updates"}</span></div>
      <div className={styles.calendarSlot}>{data ? <Calendar source={source} data={data}/> : error ? <div className={styles.failure} role="status"><p>{source.name} activity is temporarily unavailable.</p><button onClick={reload}>Try again <span aria-hidden="true">↻</span></button></div> : <div role="status" aria-label={`Loading ${source.name} activity`}><Skeleton variant="rectangular" height={150} sx={{ borderRadius: 1 }}/></div>}</div>
      <div className={styles.rowFooter}><span>{error && data ? "Showing last loaded activity." : "Scroll sideways to explore the year"}</span><span>{data ? `Checked ${new Date(data.checkedAt).toLocaleTimeString("en-GB", {hour:"2-digit",minute:"2-digit"})}` : error ? "Not connected" : "Loading activity…"}{error && data && <button onClick={reload}>Retry</button>}</span></div>
    </div>
  </article></Reveal>;
}
export default function SectionLeetCode() {
  return <Box id="leetcode" component="section" aria-labelledby="activity-heading" sx={homeSectionStyle}><Container maxWidth={false} sx={{ maxWidth: "1170px", mx: "auto", px: "20px" }}>
    <Reveal><div className={styles.header}><div><p className={styles.kicker}>CODE & CONSISTENCY</p><h2 id="activity-heading">Building. Solving.<br/><span>Showing up.</span></h2></div><p className={styles.intro}>From building projects to practising problem solving. A glimpse into the work between the projects.</p></div></Reveal>
    <div className={styles.platforms}>{sources.map((source,index) => <ActivityRow key={source.kind} source={source} index={index}/>)}</div>
    <div className={styles.footer}><p>Contributions and submissions are different measures of activity.<br/>Updated automatically; source data may be delayed.</p><div className={styles.legend} aria-label="Activity intensity from less to more"><span>Less</span>{colors.map(color=><i key={color} style={{background:color}}/>)}<span>More</span></div></div>
  </Container></Box>;
}
