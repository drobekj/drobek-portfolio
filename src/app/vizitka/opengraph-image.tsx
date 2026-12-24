import { ImageResponse } from "next/og";

// A square, compact monogram for messaging previews, readable even as a thumbnail.
export const alt = "J.D. – Jaroslav Drobek";
export const size = { width: 600, height: 600 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", alignItems: "center",
      justifyContent: "center", background: "#051321", color: "#f5f5f7",
    }}>
      <div style={{
        width: 540, height: 500, display: "flex", alignItems: "center",
        justifyContent: "center", flexDirection: "column", borderRadius: 28,
        border: "3px solid #d9b477", background: "linear-gradient(145deg,#10283e,#051321)",
      }}>
        <div style={{
          display: "flex", fontSize: 190, fontWeight: 700, color: "#f2d4a0",
          letterSpacing: "-9px", lineHeight: 1.05, marginTop: -12,
        }}>J.D.</div>
        <div style={{ width: 310, height: 3, background: "#e9c88d", marginTop: 16, marginBottom: 22 }} />
        <div style={{ display: "flex", fontSize: 42, fontWeight: 700, lineHeight: 1.1 }}>
          Jaroslav Drobek
        </div>
        <div style={{ display: "flex", fontSize: 23, color: "#94c5e8", marginTop: 12 }}>
          Matematika · Vývoj · Hudba
        </div>
      </div>
    </div>,
    size,
  );
}
