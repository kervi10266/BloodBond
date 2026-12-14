import Icon from './Icon'
import DonorCard from './DonorCard'

function DonorSection({ donors, onOpenDonorForm }) {
  return (
    <section className="donors-section" id="donors">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Community</span>
          <h2>Registered blood donors</h2>
        </div>
        <button className="outline-button" onClick={onOpenDonorForm}>
          <Icon name="user" size={17} /> Register as donor
        </button>
      </div>
      <div className="donor-grid">
        {donors.slice(0, 8).map((donor) => (
          <DonorCard key={donor.id} donor={donor} />
        ))}
      </div>
    </section>
  )
}

export default DonorSection
