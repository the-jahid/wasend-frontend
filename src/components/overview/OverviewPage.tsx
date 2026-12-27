"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { AlertTriangle, ArrowRight, MessagesSquare, RefreshCw, ShoppingBag, UserPlus } from "lucide-react";
import { ExampleDrawer, ExampleNote } from "@/components/examples/ExampleList";
import { exampleConversations, exampleOverview, isOverviewEmpty } from "@/components/examples/exampleData";
import { DashboardSidebar } from "@/components/nav/DashboardSidebar";
import { getOverview, type Overview, type OverviewConversation } from "@/lib/overview";
import { useCachedState } from "@/lib/pageCache";
import { setChatConversationAiReply } from "@/lib/chatConversations";
import { AiReplySwitch, avatarColor, conversationPartsCSS } from "@/components/chat/ConversationParts";
import { ConversationThreadView } from "@/components/conversations/ConversationThreadPage";
import styles from "./OverviewPage.module.css";

const number = new Intl.NumberFormat();

function change(current: number, previous: number): { text: string; down?: boolean } | null {
  if (previous === 0) return current > 0 ? { text: "New" } : null;
  const pct = Math.round(((current - previous) / previous) * 100);
  return { text: `${pct > 0 ? "+" : ""}${pct}%`, down: pct < 0 };
}

function Delta({ current, previous }: { current: number; previous: number }) {
  const delta = change(current, previous);
  return delta ? <span className={styles.delta} data-down={delta.down || undefined}>{delta.text}</span> : null;
}

function weekday(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: "short" });
}

function fullDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
}

/** The chart's top line: the smallest round number at or above the busiest day, halving cleanly. */
function niceTop(value: number) {
  if (value <= 4) return 4;
  const unit = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 4, 6, 8, 10].map((step) => step * unit).find((top) => top >= value) ?? value;
}

function relativeTime(value: string) {
  const minutes = Math.round((new Date(value).getTime() - Date.now()) / 60_000);
  const format = new Intl.RelativeTimeFormat(undefined, { numeric: "auto", style: "narrow" });
  if (Math.abs(minutes) < 60) return format.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return format.format(hours, "hour");
  return format.format(Math.round(hours / 24), "day");
}

function contactName(c: OverviewConversation) {
  return c.peer_name || c.peer_phone || "WhatsApp contact";
}

function initials(name: string) {
  return (
    name.replace(/[^\p{L}\p{N}\s]/gu, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "#"
  );
}

function conversationStatus(c: OverviewConversation): { label: string; kind: string } {
  if (!c.ai_reply_enabled) return { label: "AI off", kind: "off" };
  if (c.last_message_role === "assistant") return { label: "AI replied", kind: "replied" };
  return { label: "New message", kind: "new" };
}

export default function OverviewPage() {
  const { getToken, isSignedIn } = useAuth();
  const [data, setData] = useCachedState<Overview | null>("overview:chat", null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  // Recent conversations: the one open in the drawer, and the row whose AI
  // switch is saving.
  const [openId, setOpenId] = useState("");
  const [aiSavingId, setAiSavingId] = useState("");

  const toggleAi = useCallback(
    async (conversation: OverviewConversation) => {
      const next = !conversation.ai_reply_enabled;
      const patch = (enabled: boolean) =>
        setData((current) =>
          current
            ? {
                ...current,
                recent: current.recent.map((row) =>
                  row.id === conversation.id ? { ...row, ai_reply_enabled: enabled } : row
                ),
              }
            : current
        );
      patch(next);
      setAiSavingId(conversation.id);
      try {
        await setChatConversationAiReply(conversation.id, next, getToken);
      } catch (reason) {
        patch(!next);
        setError(reason instanceof Error ? reason.message : "Could not change the AI for this contact.");
      } finally {
        setAiSavingId("");
      }
    },
    [getToken, setData]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getOverview(getToken));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load the overview.");
    } finally {
      setLoading(false);
    }
  }, [getToken, setData]);

  // First load; the refresh button goes through load() for its spinner.
  useEffect(() => {
    if (!isSignedIn) return;
    let live = true;
    getOverview(getToken).then(
      (next) => {
        if (!live) return;
        setData(next);
        setError(null);
      },
      (reason: unknown) => {
        if (live) setError(reason instanceof Error ? reason.message : "Could not load the overview.");
      }
    );
    return () => {
      live = false;
    };
  }, [isSignedIn, getToken, setData]);

  return (
    <div className={`${styles.shell} app-theme`}>
      <DashboardSidebar activeLabel="Overview" stackBelow={900} />
      <main className={styles.main}>
        <div className={styles.content}>
          <header className={styles.pageHeader}>
            <div>
              <h1 className={styles.title}>Overview</h1>
              <p>What your WhatsApp AI agent did in the last 7 days.</p>
            </div>
            <div className={styles.headerActions}>
              <button
                aria-label="Refresh"
                className={styles.iconButton}
                disabled={loading}
                onClick={() => void load()}
                title="Refresh"
                type="button"
              >
                <RefreshCw aria-hidden="true" className={loading ? styles.spin : undefined} size={18} />
              </button>
              <Link className={styles.secondaryButton} href="/dashboard/chat">
                <span className={styles.labelFull}>Open Chat Agents</span>
                <span className={styles.labelShort}>Agents</span>
              </Link>
            </div>
          </header>

          {error ? (
            <div className={styles.errorBox} role="alert">
              <AlertTriangle aria-hidden="true" size={16} />
              <span>{error}</span>
              <button className={styles.textButton} onClick={() => void load()} type="button">Try again</button>
            </div>
          ) : null}

          {data && isOverviewEmpty(data) ? (
            <ExampleWeek data={data} />
          ) : data ? (
            <OverviewBody
              aiSavingId={aiSavingId}
              data={data}
              onReload={() => void load()}
              openId={openId}
              setOpenId={setOpenId}
              toggleAi={toggleAi}
            />
          ) : error ? null : (
            <OverviewSkeleton />
          )}
        </div>
      </main>
    </div>
  );
}

/** The page with example numbers and chats, until the account has its own. Its switches only move on screen. */
function ExampleWeek({ data }: { data: Overview }) {
  const [example, setExample] = useState(() => exampleOverview(data));
  const [openId, setOpenId] = useState("");
  const row = exampleConversations[example.recent.findIndex((c) => c.id === openId)];
  return (
    <>
      <ExampleNote
        action={nextStep(data.setup)}
        text="The numbers and chats below are examples. Yours replace them after your agent's first real chat."
        title="Your week will look like this"
      />
      <OverviewBody
        aiSavingId=""
        data={example}
        onReload={() => undefined}
        openId=""
        setOpenId={setOpenId}
        toggleAi={async (conversation) =>
          setExample((current) => ({
            ...current,
            recent: current.recent.map((c) =>
              c.id === conversation.id ? { ...c, ai_reply_enabled: !c.ai_reply_enabled } : c
            ),
          }))
        }
      />
      {row ? <ExampleDrawer key={openId} onClose={() => setOpenId("")} row={row} /> : null}
    </>
  );
}

function OverviewBody({
  aiSavingId,
  data,
  onReload,
  openId,
  setOpenId,
  toggleAi,
}: {
  aiSavingId: string;
  data: Overview;
  onReload: () => void;
  openId: string;
  setOpenId: (id: string) => void;
  toggleAi: (conversation: OverviewConversation) => Promise<void>;
}) {
  const closeThread = () => {
    setOpenId("");
    onReload();
  };
  const top = niceTop(Math.max(0, ...data.days.map((d) => d.replies)));
  const busiest = data.days.reduce((best, d) => (d.replies > best.replies ? d : best), data.days[0]);
  const totals = [
    { icon: MessagesSquare, label: "Active conversations", value: data.active_conversations, previous: data.active_conversations_prev },
    { icon: UserPlus, label: "New contacts", value: data.new_contacts, previous: data.new_contacts_prev },
    { icon: ShoppingBag, label: "Orders taken", value: data.orders, previous: data.orders_prev },
  ];

  return (
    <div className={styles.columns}>
      {/* Recent conversations first on the page (user ask 2026-12-01). */}
      <section className={styles.inbox} aria-labelledby="ov-recent">
        <div className={styles.panelHead}>
          <h2 id="ov-recent">Recent conversations</h2>
          {data.recent.length ? <Link className={styles.textLink} href="/dashboard/conversations">View all</Link> : null}
        </div>
        {data.recent.length === 0 ? (
          <NoConversations setup={data.setup} />
        ) : (
          // Scrolls inside the panel; each row opens its thread in a drawer, and
          // its switch turns the AI on or off for that contact.
          <ul className={styles.recent}>
            <style dangerouslySetInnerHTML={{ __html: conversationPartsCSS }} />
            {data.recent.map((c) => {
              const name = contactName(c);
              const status = conversationStatus(c);
              return (
                <li key={c.id}>
                  <div
                    className={styles.recentRow}
                    onClick={() => setOpenId(c.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setOpenId(c.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <span className={styles.avatar} style={{ background: avatarColor(c.id) }}>{initials(name)}</span>
                    <span className={styles.recentBody}>
                      <span className={`${styles.recentName} notranslate`}>{name}</span>
                      <span className={styles.recentText}>{c.preview || "—"}</span>
                    </span>
                    <span className={styles.recentMeta}>
                      <span className={styles.recentStatus} data-kind={status.kind}>{status.label}</span>
                      <span className={styles.recentTime}>{relativeTime(c.last_message_at)}</span>
                    </span>
                    <AiReplySwitch
                      busy={aiSavingId === c.id}
                      className={styles.recentAi}
                      on={c.ai_reply_enabled}
                      onToggle={() => void toggleAi(c)}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className={styles.week} aria-labelledby="ov-week">
        <h2 id="ov-week">AI replies this week</h2>
        <p className={styles.weekTotal}>
          <strong>{number.format(data.replies)}</strong>
          <span>
            <Delta current={data.replies} previous={data.replies_prev} />
            {data.replies_prev > 0
              ? `${number.format(data.replies_prev)} the week before`
              : `to ${number.format(data.incoming)} customer ${data.incoming === 1 ? "message" : "messages"}`}
          </span>
        </p>

        <div className={styles.chart} role="group" aria-label="AI replies per day">
          <div aria-hidden="true" className={styles.gridlines}>
            {[top, top / 2, 0].map((tick) => <i key={tick}>{tick ? <span>{number.format(tick)}</span> : null}</i>)}
          </div>
          <div className={styles.bars}>
            {data.days.map((d, index) => (
              <div
                aria-label={`${fullDate(d.date)}: ${d.replies} AI replies, ${d.incoming} customer messages`}
                className={styles.barCol}
                data-edge={index < 2 ? "start" : index > data.days.length - 3 ? "end" : undefined}
                key={d.date}
                role="img"
                tabIndex={0}
              >
                <div className={styles.barTrack}>
                  {d.replies > 0 ? (
                    <div className={styles.bar} style={{ height: `max(4px, ${(d.replies / top) * 100}%)` }}>
                      {d.date === busiest.date ? <span className={styles.barValue}>{number.format(d.replies)}</span> : null}
                    </div>
                  ) : null}
                </div>
                <span className={styles.barDay}>{weekday(d.date)}</span>
                <div aria-hidden="true" className={styles.tip}>
                  <span>{fullDate(d.date)}</span>
                  <span><strong>{number.format(d.replies)}</strong> AI {d.replies === 1 ? "reply" : "replies"}</span>
                  <span><strong>{number.format(d.incoming)}</strong> customer {d.incoming === 1 ? "message" : "messages"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <dl className={styles.totals}>
          {totals.map((t) => (
            <div key={t.label}>
              <dt><t.icon aria-hidden="true" size={19} strokeWidth={1.9} />{t.label}</dt>
              <dd><Delta current={t.value} previous={t.previous} />{number.format(t.value)}</dd>
            </div>
          ))}
        </dl>
      </section>

        {openId ? (
          <>
            <button
              aria-label="Close conversation"
              className={styles.drawerBackdrop}
              onClick={closeThread}
              type="button"
            />
            <aside aria-label="Conversation" className={styles.drawer}>
              <ConversationThreadView
                backHref="/dashboard/conversations"
                conversationId={openId}
                fromAgent
                key={openId}
                onClose={closeThread}
              />
            </aside>
          </>
        ) : null}
    </div>
  );
}

/** The next thing to do before customers can write in, from what setup is missing. */
function nextStep(setup: Overview["setup"]) {
  if (!setup.chat_agents) return { label: "Create a chat agent", href: "/dashboard/chat" };
  if (!setup.phone_numbers_connected) return { label: "Link a WhatsApp number", href: "/dashboard/phone-numbers" };
  return { label: "Open Chat Agents", href: "/dashboard/chat" };
}

function NoConversations({ setup }: { setup: Overview["setup"] }) {
  const next = nextStep(setup);
  return (
    <div className={styles.empty}>
      <Image alt="" height={210} src="/wasend-assistant-blue.webp" width={210} />
      <div>
        <h3>No conversations yet</h3>
        <p>Every chat your agent answers appears here.</p>
        <Link className={styles.primaryButton} href={next.href}>
          {next.label}
          <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading overview" className={styles.columns}>
      <div className={`${styles.inbox} ${styles.skeleton}`} />
      <div className={`${styles.week} ${styles.skeleton}`} />
    </div>
  );
}
