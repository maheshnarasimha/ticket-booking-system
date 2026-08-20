function StatusCard({ label, value }) {
  return (
    <section className="status-card" aria-label={`${label} status`}>
      <strong>{label}</strong>
      <span>{value}</span>
    </section>
  )
}

export default StatusCard
