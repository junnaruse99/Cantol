export default function StatCard({ label, value, color }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: "18px 22px",
      border: "1px solid #F3F4F6", flex: 1, minWidth: 120,
      borderTop: `3px solid ${color}`,
    }}>
      <div style={{ fontSize: 28, fontWeight: 800, color, fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 6, fontWeight: 500 }}>{label}</div>
    </div>
  );
}
