import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * Branded share images (Open Graph) for WhatsApp, LinkedIn, Facebook, X etc.
 * Generated at build time with fonts bundled in src/assets/fonts (SIL OFL).
 */
export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

const fontDirectory = join(process.cwd(), "src/assets/fonts");
const fonts = Promise.all([
  readFile(join(fontDirectory, "Fraunces-SemiBold.ttf")),
  readFile(join(fontDirectory, "Fraunces-Italic.ttf")),
  readFile(join(fontDirectory, "SourceSans3-SemiBold.ttf")),
]);

const colors = {
  navy: "#13213f",
  navyDeep: "#0a1429",
  terracotta: "#a84b2a",
  gold: "#d8b65e",
  cream: "#fbf7ef",
  mist: "#c9d2e3",
};

type OgImageInput = {
  title: string;
  subtitle: string;
};

export async function renderOgImage({ title, subtitle }: OgImageInput) {
  const [serif, serifItalic, sans] = await fonts;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyDeep} 100%)`,
          padding: "0 80px",
          fontFamily: "Source Sans 3",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: `2px solid ${colors.gold}`,
            borderRadius: 24,
            opacity: 0.55,
            display: "flex",
          }}
        />
        <svg width="230" height="230" viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
          <circle cx="32" cy="32" r="32" fill={colors.terracotta} />
          <circle cx="32" cy="32" r="27.5" fill={colors.navy} />
          <circle cx="32" cy="32" r="24" fill="none" stroke={colors.gold} strokeWidth="0.9" />
          <path
            d="M32 15l4.98 4.98h7.04v7.04L49 32l-4.98 4.98v7.04h-7.04L32 49l-4.98-4.98h-7.04v-7.04L15 32l4.98-4.98v-7.04h7.04Z"
            fill="none"
            stroke={colors.gold}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="4.2" fill={colors.gold} />
        </svg>

        <div style={{ display: "flex", flexDirection: "column", marginLeft: 64, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span style={{ fontFamily: "Fraunces", fontWeight: 600, fontSize: 64, letterSpacing: 7, color: colors.cream }}>
              {site.wordmark}
            </span>
            <span style={{ marginLeft: 18, fontSize: 22, letterSpacing: 8, color: colors.gold, textTransform: "uppercase" }}>
              {site.wordmarkSub}
            </span>
          </div>
          <div style={{ display: "flex", width: 120, height: 3, background: colors.gold, margin: "26px 0" }} />
          <span style={{ fontFamily: "Fraunces", fontWeight: 600, fontSize: 56, lineHeight: 1.1, color: colors.cream }}>
            {title}
          </span>
          <span style={{ marginTop: 18, fontSize: 28, lineHeight: 1.35, color: colors.mist }}>{subtitle}</span>
          <span style={{ marginTop: 30, fontFamily: "Fraunces", fontStyle: "italic", fontSize: 30, color: colors.gold }}>
            {site.tagline}
          </span>
        </div>
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [
        { name: "Fraunces", data: serif, weight: 600, style: "normal" },
        { name: "Fraunces", data: serifItalic, weight: 400, style: "italic" },
        { name: "Source Sans 3", data: sans, weight: 600, style: "normal" },
      ],
    },
  );
}
