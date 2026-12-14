function Stats() {
  const stats = [
    ['12,450+', 'Active Donors'],
    ['85+', 'Partner Hospitals'],
    ['38,200+', 'Lives Saved'],
    ['24/7', 'Blood Availability'],
  ]

  return (
    <section className="stats" aria-label="Blood donation statistics">
      {stats.map(([value, label]) => (
        <div key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  )
}

export default Stats
