export default function GlowOrbs() {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
      <div style={{
        position: "absolute",
        left: "-350px",
        top: "-100px",
        width: "900px",
        height: "900px",
        borderRadius: "50%",
        background: "rgba(6,182,212,0.10)",
        filter: "blur(200px)",
      }} />
      <div style={{
        position: "absolute",
        left: "50%",
        top: "180px",
        transform: "translateX(-50%)",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "rgba(59,130,246,0.10)",
        filter: "blur(160px)",
      }} />
      <div style={{
        position: "absolute",
        right: "-300px",
        top: "100px",
        width: "800px",
        height: "800px",
        borderRadius: "50%",
        background: "rgba(217,70,239,0.10)",
        filter: "blur(180px)",
      }} />
    </div>
  );
}
