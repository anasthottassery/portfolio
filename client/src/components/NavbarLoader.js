"use client"; 

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./project-pages/ProjectExperience.module.css";
import dynamic from "next/dynamic";
const Navbar = dynamic(() => import("@Navbar"), { ssr: false });

export default function NavbarLoader() {
  const pathname = usePathname();
  if (["/projects/relay", "/projects/muvv"].includes(pathname)) {
    return <header className={`${styles.page} ${pathname.endsWith("relay") ? styles.relay : styles.muvv}`}><nav className={styles.projectHeader} aria-label="Main navigation"><Link className={styles.siteBrand} href="/" aria-label="MD.AT home">MD.AT</Link><div><Link href="/projects" aria-current="location">Projects</Link><Link href="/resume">Resume</Link><Link href="/contact">Contact</Link></div></nav></header>;
  }
  return <Navbar />;
}