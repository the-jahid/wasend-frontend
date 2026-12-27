import { ImageResponse } from "next/og";
import { MetadataLogo } from "@/components/metadata-logo";
import { site } from "@/lib/site";

/** The picture shown when a page is shared in a chat or on social media. */
export function socialCard({ title, line, foot }: { title: string; line: string; foot: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#e6efff",
          color: "#0b1a3b",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <MetadataLogo size={72} />
          <div style={{ fontSize: 44, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#0b4fe8" }}>{line}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#4e5d7c" }}>{foot}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
