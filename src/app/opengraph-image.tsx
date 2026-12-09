import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name} — Luyện nói tiếng Anh mỗi ngày bằng Shadowing`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const [extraBold, medium, logo] = await Promise.all([
  readFile(join(process.cwd(), "assets/BeVietnamPro-ExtraBold.ttf")),
  readFile(join(process.cwd(), "assets/BeVietnamPro-Medium.ttf")),
  readFile(join(process.cwd(), "public/logo.jpg")),
]);
const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;

const BARS = [30, 55, 80, 45, 100, 65, 85, 40, 70, 95, 50, 75, 35, 60, 90, 45, 70, 30, 55, 80];

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#111417",
          color: "white",
          fontFamily: "Be Vietnam Pro",
          padding: 72,
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <img src={logoSrc} width={88} height={88} style={{ borderRadius: 44 }} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 36, fontWeight: 800 }}>{site.name}</span>
              <span style={{ fontSize: 24, fontWeight: 500, color: "#74cbbf" }}>{site.handle}</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 64,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: -2,
            }}
          >
            <span>Mỗi ngày vài phút,</span>
            <span style={{ color: "#3fb3a6" }}>nói tiếng Anh tự nhiên hơn.</span>
          </div>
          <span style={{ marginTop: 32, fontSize: 30, fontWeight: 500, color: "rgba(255,255,255,0.65)" }}>
            Luyện nghe & nói bằng Shadowing · A2 – B2 · Miễn phí
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            right: 72,
            bottom: 72,
            display: "flex",
            alignItems: "center",
            gap: 8,
            height: 90,
          }}
        >
          {BARS.map((h, i) => (
            <div
              key={i}
              style={{ width: 7, height: `${h}%`, borderRadius: 4, background: "#1f9a8d" }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Be Vietnam Pro", data: extraBold, weight: 800, style: "normal" },
        { name: "Be Vietnam Pro", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
