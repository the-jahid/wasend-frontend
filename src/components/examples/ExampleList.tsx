"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, X, type LucideIcon } from "lucide-react";
import type { ExampleRow } from "./exampleData";
import styles from "./ExampleList.module.css";

type NoteProps = {
  title: string;
  text: string;
  /** The next step towards real data. Left out where the page header already has the button. */
  action?: { label: string; href: string };
};

/** Says that what follows is made up, and what brings the real thing. */
export function ExampleNote({ title, text, action }: NoteProps) {
  return (
    <div className={styles.note}>
      <Image alt="" height={76} src="/wasend-assistant-blue.webp" width={76} />
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {action ? (
        <Link href={action.href}>
          {action.label}
          <ArrowRight aria-hidden="true" size={17} />
        </Link>
      ) : null}
    </div>
  );
}

function RowIcon({ icon: Icon, name }: { icon?: LucideIcon; name: string }) {
  return (
    <span className={styles.icon} data-person={!Icon || undefined}>
      {Icon ? <Icon aria-hidden="true" size={21} strokeWidth={1.8} /> : name.slice(0, 1)}
    </span>
  );
}

/** An example opened at the side, where the real ones open. A native dialog: it holds focus and closes on Escape. */
export function ExampleDrawer({ icon, onClose, row }: { icon?: LucideIcon; onClose: () => void; row: ExampleRow }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);
  const close = () => ref.current?.close();

  return (
    <dialog
      aria-labelledby="example-title"
      className={styles.drawer}
      // The panel's own content covers it edge to edge, so a click on the
      // dialog itself is a click on the dimmed page behind.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      onClose={onClose}
      ref={ref}
    >
      <div className={styles.panel}>
        <header className={styles.head}>
          <RowIcon icon={icon} name={row.name} />
          <span className={styles.body}>
            <h2 id="example-title">{row.name}</h2>
            <span>{row.sub}</span>
          </span>
          <span className={styles.chip} data-tone={row.tone}>{row.chip}</span>
          <button aria-label="Close" className={styles.close} onClick={close} type="button">
            <X aria-hidden="true" size={19} />
          </button>
        </header>
        {row.messages ? (
          <div className={styles.chat}>
            {row.messages.map((message, index) => (
              <p data-reply={index % 2 === 1 || undefined} key={message}>{message}</p>
            ))}
          </div>
        ) : null}
        {row.facts ? (
          <dl className={styles.facts}>
            {row.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <p className={styles.foot}>
          {row.messages ? "This is an example chat, so you can't reply to it." : "This is an example, so there is nothing to edit."}
        </p>
      </div>
    </dialog>
  );
}

/**
 * What a page looks like in use, shown only while the account has nothing of
 * its own there. The rows live in the browser: they are never saved or sent,
 * never reach another page's pickers, and go once the first real one arrives.
 */
export default function ExampleList({ icon, rows, ...note }: NoteProps & { icon?: LucideIcon; rows: ExampleRow[] }) {
  const [open, setOpen] = useState<ExampleRow | null>(null);
  return (
    <section aria-label="Examples" className={styles.examples}>
      <ExampleNote {...note} />
      <ul className={styles.list}>
        {rows.map((row) => (
          <li key={row.name}>
            <button aria-haspopup="dialog" className={styles.row} onClick={() => setOpen(row)} type="button">
              <RowIcon icon={icon} name={row.name} />
              <span className={styles.body}>
                <strong>{row.name}</strong>
                <span>{row.sub}</span>
              </span>
              <span className={styles.chip} data-tone={row.tone}>{row.chip}</span>
              <ChevronRight aria-hidden="true" className={styles.arrow} size={18} />
            </button>
          </li>
        ))}
      </ul>
      {open ? <ExampleDrawer icon={icon} key={open.name} onClose={() => setOpen(null)} row={open} /> : null}
    </section>
  );
}
