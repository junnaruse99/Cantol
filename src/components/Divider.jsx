export default function Divider({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0 14px" }}>
      <div style={{ flex: 1, height: 1, background: "#F3F4F6" }} />
      <span style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 700, letterSpacing: 1 }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: "#F3F4F6" }} />
    </div>
  );
}
