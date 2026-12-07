"use client";
import { useLenis } from "lenis/react";

export default function SmoothAnchor({ href, children, ...props }) {
  const lenis = useLenis();
  const navigate = event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.location.hash !== href) window.history.pushState(null, "", href);
    // Move keyboard focus without triggering a second, instant browser scroll.
    target.focus({ preventScroll: true });
    if (lenis) {
      lenis.scrollTo(target, { offset: -24, duration: 1.1, easing: t => 1 - Math.pow(1 - t, 3), immediate: reduced });
    } else {
      target.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    }
  };
  return <a {...props} href={href} onClick={navigate}>{children}</a>;
}
