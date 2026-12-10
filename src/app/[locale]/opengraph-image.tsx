import { ImageResponse } from "next/og";

import { defaultLocale, getSite, isLocale } from "@/content/site";

export const alt = "SAWALA.AYA — Product Design & Creative Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type OpenGraphImageProps = {
  params: Promise<{ locale: string }>;
};

export default async function OpenGraphImage({ params }: OpenGraphImageProps) {
  const { locale } = await params;
  const content = getSite(isLocale(locale) ? locale : defaultLocale);
  const host = new URL(content.url).host;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        overflow: "hidden",
        padding: "60px 72px 56px",
        background: "linear-gradient(140deg, #0B5A55 0%, #043D3A 38%, #00130F 78%)",
        color: "#F4F7F6",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -150,
          top: -170,
          width: 620,
          height: 620,
          borderRadius: 9999,
          border: "1px solid rgba(244,247,246,0.18)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 40,
          top: 70,
          width: 330,
          height: 330,
          borderRadius: 9999,
          background:
            "radial-gradient(circle at 30% 30%, rgba(127,231,219,0.32), rgba(127,231,219,0.02) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -120,
          bottom: -190,
          width: 460,
          height: 460,
          borderRadius: "100% 0 100% 0",
          border: "1px solid rgba(244,247,246,0.14)",
          transform: "rotate(-18deg)",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 18,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: "rgba(244,247,246,0.62)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 9,
              height: 9,
              borderRadius: 9999,
              background: "#7FE7DB",
            }}
          />
          {content.role}
        </div>
        <div>{host}</div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 152,
            fontWeight: 600,
            letterSpacing: -9,
            lineHeight: 0.9,
          }}
        >
          SAWALA
          <span style={{ color: "#7FE7DB" }}>.</span>
          AYA
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            letterSpacing: -0.5,
            color: "rgba(244,247,246,0.78)",
          }}
        >
          {content.tagline}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(244,247,246,0.16)",
          paddingTop: 26,
          fontSize: 18,
          letterSpacing: 2.5,
          textTransform: "uppercase",
          color: "rgba(244,247,246,0.48)",
        }}
      >
        <div>{content.seo.ogKicker}</div>
        <div>{content.seo.ogNote}</div>
      </div>
    </div>,
    size,
  );
}
