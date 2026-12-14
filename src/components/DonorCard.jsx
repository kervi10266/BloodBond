import Icon from './Icon'

function DonorCard({ donor }) {
  const initials = donor.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)

  return (
    <article className="donor-card">
      <div className="avatar">{initials}</div>
      <div className="donor-info">
        <h3>{donor.name}</h3>
        <p>{donor.hospital}</p>
      </div>
      <span className="type-badge">{donor.type}</span>
      <div className="availability">
        <Icon name="clock" size={14} /> {donor.available}
      </div>
    </article>
  )
}

export default DonorCard
