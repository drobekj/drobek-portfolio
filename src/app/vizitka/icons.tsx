export function SymbolIcon({ name }: { name: "book" | "mail" | "handshake" | "link" | "download" }) {
  const paths = {
    book: <><path d="M12 5c-3-3-7-3-10-1v15c3-2 7-2 10 1 3-3 7-3 10-1V4c-3-2-7-2-10 1Z"/><path d="M12 5v15"/></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 8L22 6"/></>,
    handshake: <><path d="m2 12 4-7 5 2 3-1 8 6-4 5-2-1-2 2-2-1-2 1-5-5Z"/><path d="m6 5-2-1-3 7 3 2M18 7l2-2 3 7-2 2M11 7l-4 4c1 2 3 2 5 0l6 6M8 14l3 3m1-3 3 3"/></>,
    link: <><path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2"/><path d="M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/></>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
