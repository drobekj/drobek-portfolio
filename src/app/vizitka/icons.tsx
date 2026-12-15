export function SymbolIcon({ name }: { name: "book" | "mail" | "handshake" | "link" | "download" | "portfolio" | "globe" | "linkedin" | "github" | "instagram" | "dumbbell" | "mic" | "stop" }) {
  const paths = {
    book: <><path d="M12 5c-3-3-7-3-10-1v15c3-2 7-2 10 1 3-3 7-3 10-1V4c-3-2-7-2-10 1Z"/><path d="M12 5v15"/></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 8L22 6"/></>,
    // Lucide Handshake and Briefcase Business (ISC), see vendor/LUCIDE-LICENSE.txt.
    handshake: <><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></>,
    portfolio: <><path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/></>,
    globe: <><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></>,
    link: <><path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2"/><path d="M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/></>,
    linkedin: <><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7m0-10h.01M11 17v-7m0 3c0-4 6-4 6 0v4"/></>,
    github: <><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.5c0-1 .1-1.6-.5-2.2 3.4-.4 6.9-1.7 6.9-7.5 0-1.6-.6-2.9-1.6-4 .2-.4.7-1.9-.2-4.1 0 0-1.3-.4-4.2 1.6a15 15 0 0 0-7.8 0C4.7-.4 3.4 0 3.4 0c-.9 2.2-.4 3.7-.2 4.1-1 1.1-1.6 2.4-1.6 4 0 5.8 3.5 7.1 6.9 7.5-.5.5-.7 1.2-.7 2.1v3.6" transform="translate(1 1) scale(.92)"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
    dumbbell: <><rect x="4" y="5" width="4" height="14" rx="1"/><rect x="16" y="5" width="4" height="14" rx="1"/><path d="M8 12h8M2 9v6m20-6v6"/></>,
    mic: <><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/></>,
    stop: <rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
