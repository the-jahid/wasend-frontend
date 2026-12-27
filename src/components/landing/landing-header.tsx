"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AccountActions, type StartLabels } from "@/components/account-actions";
import { Logo } from "@/components/logo";
import { barNav, nav } from "@/lib/site";

const menuId = "landing-menu";

type NavLink = { href: string; label: string };

/** Pages in another language pass their own links and words; the rest get the English ones. */
export function LandingHeader({ items = nav, barItems = barNav, home, login, labels, menu = ["Open navigation", "Close navigation"] }: {
  items?: readonly NavLink[];
  barItems?: readonly NavLink[];
  home?: string;
  login?: string;
  labels?: StartLabels;
  /** Open, then close. */
  menu?: readonly [string, string];
} = {}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <div className="wrap nav-inner">
        <Logo label={home} onClick={() => setOpen(false)} />
        <nav aria-label="Main" className="bar-nav">
          {barItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="account-actions"><AccountActions login={login} labels={labels} /></div>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label={open ? menu[1] : menu[0]}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id={menuId} aria-label="Main" className="menu-nav lg:hidden" hidden={!open}>
        {items.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
        ))}
      </nav>
    </header>
  );
}
