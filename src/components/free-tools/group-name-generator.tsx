"use client";

import { Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { GROUP_NAME_LIMIT, groupKinds, groupNames, type GroupKind } from "@/lib/group-names";
import { Choices, CopyButton } from "./ui";

const SHOWN = 12;
const EMOJI: Record<GroupKind, string[]> = {
  friends: ["🔥", "😂", "✨", "🍕"], family: ["❤️", "🏡", "🥘", "👨‍👩‍👧"], cousins: ["🎉", "👊", "😎", "🍿"], girls: ["💅", "👑", "💕", "🌸"], work: ["☕", "💼", "📌", "✅"],
  school: ["📚", "🎓", "✏️", "😴"], business: ["🛍️", "⭐", "🎁", "📦"], sport: ["🏆", "⚽", "🏏", "🎮"], places: ["✈️", "🌍", "🏘️", "🚗"],
};

export function GroupNameGenerator() {
  const [kind, setKind] = useState<GroupKind>("friends");
  const [word, setWord] = useState("");
  const [emoji, setEmoji] = useState(false);
  /** Null keeps the written order, so the server and the browser draw the same list first. */
  const [seed, setSeed] = useState<number | null>(null);

  const names = useMemo(() => {
    const all = groupNames(kind, word);
    if (seed === null) return all.slice(0, SHOWN);
    // The same seed gives the same order, so typing a word doesn't reshuffle the rest.
    let state = seed;
    const next = () => (state = (state * 48271) % 2147483647) / 2147483647;
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return all.slice(0, SHOWN);
  }, [kind, word, seed]);

  return (
    <div className="options">
      <Choices label="Who is the group for?" value={kind} options={groupKinds} onChange={setKind} />
      <div className="names-row">
        <label className="field"><span>Add a name, place or team (optional)</span><input type="text" maxLength={40} value={word} placeholder="Lagos" onChange={(event) => setWord(event.target.value)} /></label>
        <label className="check"><input type="checkbox" checked={emoji} onChange={(event) => setEmoji(event.target.checked)} /> Add an emoji</label>
        <button type="button" className="button" onClick={() => setSeed(1 + Math.floor(Math.random() * 2147483645))}><Shuffle size={18} aria-hidden="true" /> Show others</button>
      </div>
      <ul className="names" aria-label="Group names">
        {names.map((name, i) => {
          const full = emoji ? `${name} ${EMOJI[kind][i % EMOJI[kind].length]}` : name;
          return <li key={name}><span>{full}</span><CopyButton text={full} describe={full} /></li>;
        })}
      </ul>
      <p className="option-note">WhatsApp allows up to {GROUP_NAME_LIMIT} characters, but short names show in full in the chat list.</p>
    </div>
  );
}
