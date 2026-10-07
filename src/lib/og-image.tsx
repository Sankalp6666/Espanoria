import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand, site } from "@/content/site";
import { plainText } from "./text";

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
const logo = readFile(join(process.cwd(), "public", brand.logo.src)).then(
  (file) => `data:image/png;base64,${file.toString("base64")}`,
);

const colors = {
  navy: "#13213f",
  navyDeep: "#0a1429",
  gold: "#d8b65e",
  cream: "#fbf7ef",
  mist: "#c9d2e3",
};

type OgImageInput = {
  title: string;
  subtitle: string;
};

export async function renderOgImage({ title, subtitle }: OgImageInput) {
  const [[serif, serifItalic, sans], logoSrc] = await Promise.all([fonts, logo]);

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
        {/* eslint-disable-next-line @next/next/no-img-element -- share images are drawn by next/og, not the browser */}
        <img src={logoSrc} width={250} height={250} alt="" style={{ flexShrink: 0 }} />

        <div style={{ display: "flex", flexDirection: "column", marginLeft: 64, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span style={{ fontFamily: "Fraunces", fontWeight: 600, fontSize: 64, letterSpacing: 7, color: colors.cream }}>
              {brand.wordmark}
            </span>
            <span style={{ marginLeft: 18, fontSize: 22, letterSpacing: 8, color: colors.gold, textTransform: "uppercase" }}>
              {brand.wordmarkSub}
            </span>
          </div>
          <div style={{ display: "flex", width: 120, height: 3, background: colors.gold, margin: "26px 0" }} />
          <span style={{ fontFamily: "Fraunces", fontWeight: 600, fontSize: 56, lineHeight: 1.1, color: colors.cream }}>
            {title}
          </span>
          <span style={{ marginTop: 18, fontSize: 28, lineHeight: 1.35, color: colors.mist }}>{subtitle}</span>
          <span style={{ marginTop: 30, fontFamily: "Fraunces", fontStyle: "italic", fontSize: 30, color: colors.gold }}>
            {plainText(site.tagline)}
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
