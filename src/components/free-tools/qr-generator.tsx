"use client";

import { Download } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { chatLink, type PhoneCountry } from "@/lib/phone";
import { contrastWithWhite, isWhatsAppLink, qrSvg, type QrOptions } from "@/lib/qr";
import { PhoneField, usePhone } from "./phone-field";
import { Choices, saveFile } from "./ui";

const COLOURS = [
  { value: "#0b1a3b", label: "Navy" },
  { value: "#000000", label: "Black" },
  { value: "#0b4fe8", label: "Blue" },
  { value: "custom", label: "Other" },
];
/** Below this, phones struggle to tell the squares from the white. */
const LOWEST_CONTRAST = 3;
const PNG_WIDTH = 1600;

function readFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function QrGenerator({ countries }: { countries: PhoneCountry[] }) {
  const phone = usePhone(countries);
  const [source, setSource] = useState<"number" | "link">("number");
  const [message, setMessage] = useState("");
  const [pasted, setPasted] = useState("");
  const [colour, setColour] = useState("#0b1a3b");
  const [other, setOther] = useState("#7a1fd1");
  const [design, setDesign] = useState<Pick<QrOptions, "shape" | "centre" | "logo" | "caption">>({ shape: "rounded", centre: "chat", logo: "", caption: "" });
  const [error, setError] = useState("");
  const change = (next: Partial<typeof design>) => setDesign((current) => ({ ...current, ...next }));

  const link = pasted.trim();
  const ready = source === "number" ? Boolean(phone.number.digits) : isWhatsAppLink(link);
  // Until there's something to encode, the preview shows what a finished code looks like.
  const target = useDeferredValue(source === "link" ? (ready ? link : "https://wa.me/") : ready ? chatLink(phone.number.digits, message) : "https://wa.me/");
  const chosenColour = colour === "custom" ? other : colour;
  const code = useMemo(() => qrSvg({ ...design, text: target, colour: chosenColour }), [design, target, chosenColour]);
  const picture = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(code.svg)}`;

  async function savePng() {
    setError("");
    try {
      const image = new Image();
      image.src = picture;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = PNG_WIDTH;
      canvas.height = Math.round((PNG_WIDTH * code.height) / code.width);
      canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("empty");
      saveFile(blob, "whatsapp-qr-code.png");
    } catch {
      setError("The PNG couldn’t be made in this browser. Download the SVG instead.");
    }
  }

  return (
    <div className="split split-even">
      <div className="options">
        <Choices
          label="What should the code open?"
          value={source}
          options={[{ value: "number", label: "A chat with my number" }, { value: "link", label: "A group or channel link" }]}
          onChange={setSource}
        />
        {source === "number" ? (
          <>
            <PhoneField phone={phone} label="Your WhatsApp number" />
            <label className="field">
              <span>First message (optional)</span>
              <input type="text" maxLength={200} value={message} placeholder="Hi, I’m at your shop" onChange={(event) => setMessage(event.target.value)} />
            </label>
          </>
        ) : (
          <label className="field">
            <span>WhatsApp link</span>
            <input type="url" value={pasted} placeholder="https://chat.whatsapp.com/…" onChange={(event) => setPasted(event.target.value)} />
            {link && !ready && <small>Paste a link that starts with https:// and leads to wa.me or whatsapp.com.</small>}
          </label>
        )}
        <Choices label="Style" value={design.shape} options={[{ value: "rounded", label: "Rounded" }, { value: "square", label: "Square" }, { value: "dots", label: "Dots" }]} onChange={(shape) => change({ shape })} />
        <Choices label="Colour" value={colour} options={COLOURS} onChange={setColour} />
        {colour === "custom" && <label className="field"><span>Choose a colour</span><input type="color" value={other} onChange={(event) => setOther(event.target.value)} /></label>}
        {contrastWithWhite(chosenColour) < LOWEST_CONTRAST && <p className="option-note" role="status">This colour is too light for many phones to scan. Pick a darker one.</p>}
        <Choices
          label="In the middle"
          value={design.centre}
          options={[{ value: "chat", label: "Chat bubble" }, { value: "logo", label: "My logo" }, { value: "none", label: "Nothing" }]}
          onChange={(centre) => change({ centre })}
        />
        {design.centre === "logo" && (
          <label className="field">
            <span>Logo</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (file) change({ logo: await readFile(file) });
              }}
            />
          </label>
        )}
        <label className="field">
          <span>Words under the code</span>
          <input type="text" maxLength={32} value={design.caption} placeholder="Chat with us" onChange={(event) => change({ caption: event.target.value })} />
        </label>
      </div>
      <div className="result result-qr">
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn in the browser */}
        <img src={picture} alt={ready ? "Your WhatsApp QR code" : "Example of a finished QR code"} data-empty={!ready} />
        <p className="option-note" role="status">{ready ? "Scan it with your phone before you print it." : source === "number" ? "This is an example. Type your number to make yours." : "This is an example. Paste your link to make yours."}</p>
        <div className="button-row">
          <button type="button" className="action action-primary" disabled={!ready} onClick={savePng}><Download size={19} aria-hidden="true" /> Download PNG</button>
          <button type="button" className="button" disabled={!ready} onClick={() => saveFile(new Blob([code.svg], { type: "image/svg+xml" }), "whatsapp-qr-code.svg")}>Download SVG</button>
        </div>
        {error && <p className="option-note" role="alert">{error}</p>}
      </div>
    </div>
  );
}
