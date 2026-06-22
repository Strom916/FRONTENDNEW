export default function Home() {
  return (
    <main style={{ 
      minHeight: "100vh", 
      background: "#000",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <h1 style={{
        fontSize: "120px",
        fontWeight: 900,
        background: "linear-gradient(to right, #22d3ee, #3b82f6, #d946ef)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}>
        STROM AI
      </h1>
      <p style={{ color: "white", fontSize: "24px" }}>
        If you can see this, the issue is in a component
      </p>
    </main>
  );
}
