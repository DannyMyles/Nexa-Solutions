import { ImageResponse } from "next/og"

export const alt = "NexaGen Solutions: ERPNext and business systems in Kenya"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Share image in the site's colours: deep teal band, wordmark, one line of positioning. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", background: "linear-gradient(135deg, #093c3a 0%, #0b2b25 60%, #1c714a 100%)", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 44, fontWeight: 700, letterSpacing: -2 }}>
          <span style={{ color: "#ffffff" }}>Nexa</span>
          <span style={{ color: "#43bb92" }}>Gen</span>
          <span style={{ color: "#9fe0c6", fontSize: 22, letterSpacing: 8, marginLeft: 18, fontWeight: 500 }}>SOLUTIONS</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#ffffff", lineHeight: 1.1, display: "flex" }}>Run your whole business</div>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#43bb92", lineHeight: 1.1, display: "flex" }}>on one connected system.</div>
          <div style={{ marginTop: 28, fontSize: 26, color: "rgba(255,255,255,0.8)", display: "flex" }}>ERPNext · Custom software · M-Pesa & KRA eTIMS integrations</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "rgba(255,255,255,0.7)" }}>
          <span>nexagensolutions.com</span>
          <span>Nairobi, Kenya</span>
        </div>
      </div>
    ),
    size,
  )
}
