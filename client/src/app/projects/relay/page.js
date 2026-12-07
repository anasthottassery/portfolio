import ProjectExperience from "@/components/project-pages/ProjectExperience";
export const metadata = { title: "Relay — Cross-platform communication | Mohammed Anas", description: "Explore Relay, an ongoing cross-platform device communication framework using BLE discovery and Wi-Fi transports.", alternates: { canonical: "/projects/relay" }, openGraph: { title: "Relay — Different devices. Common ground.", description: "A cross-platform communication framework in development.", url: "/projects/relay" } };
export default function RelayPage() { return <ProjectExperience kind="relay" />; }
