"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search" },
  { href: "/applications", label: "Applications" },
  { href: "/ml-ds", label: "ML/DS" },
  { href: "/insurance", label: "Insurance" },
  { href: "/research", label: "Research" },
  { href: "/vs", label: "University" },
  { href: "/ss", label: "High School" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (pathname === href) return true;
  if (pathname.startsWith(href + "/")) return true;
  return false;
}

export function Header() {
  const pathname = usePathname() || "/";

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:gap-0 lg:px-8 lg:py-4">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 self-start lg:flex-nowrap lg:shrink-0 lg:self-center">
          <Link
            href="/"
            className="whitespace-nowrap text-sm font-semibold tracking-tight hover:opacity-80"
          >
            Jaroslav Drobek
          </Link>

          <Link
            href="/vizitka?lang=en"
            prefetch={false}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[5px] border border-[#3b627e] bg-[#051321] px-2.5 py-1 text-xs font-medium leading-[18px] text-[#a0d7f6] transition-colors hover:border-[#9bd3f4] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b627e]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 text-[#ffc779]"
              aria-hidden="true"
            >
              <rect x="2.5" y="5" width="19" height="14" rx="2" />
              <circle cx="8" cy="10" r="1.7" />
              <path d="M5 15c.2-1.6 1.3-2.5 3-2.5s2.8.9 3 2.5M14 9.5h4.5M14 13h4.5" />
            </svg>
            <span>Business Card</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm lg:ml-auto lg:justify-end lg:gap-3">
          {items.map((it) => {
            const active = isActive(pathname, it.href);

            return (
              <Link
                key={it.href}
                href={it.href}
                className={
                  active
                    ? "whitespace-nowrap rounded-full bg-black px-2.5 py-1 text-white sm:px-3 sm:py-1.5"
                    : "whitespace-nowrap rounded-full px-2.5 py-1 text-gray-600 hover:text-black sm:px-3 sm:py-1.5"
                }
              >
                {it.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
