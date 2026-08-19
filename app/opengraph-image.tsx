import { ImageResponse } from "next/og";

export const alt =
  "Neil John Gonzales — Senior CMS Developer and Digital Experience Specialist";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#09090b",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 500,
            color: "#a1a1aa",
            marginBottom: 24,
          }}
        >
          SENIOR CMS DEVELOPER · DIGITAL EXPERIENCE SPECIALIST
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-2px",
            maxWidth: 1000,
          }}
        >
          Neil John Gonzales
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 32,
            lineHeight: 1.3,
            color: "#d4d4d8",
            marginTop: 24,
            maxWidth: 900,
          }}
        >
          Enterprise CMS · Web Development · Engineering Leadership
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 22,
            color: "#71717a",
            marginTop: 48,
          }}
        >
          Drupal · Sitecore · WordPress · AEM · React · Next.js
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}