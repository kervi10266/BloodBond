import Icon from './Icon'

function HospitalCard({ hospital, bloodType, bloodTypes }) {
  return (
    <article className="hospital-card">
      <div className="hospital-top">
        <div className="hospital-mark"><Icon name="heart" size={24} /></div>
        <div>
          <h3>{hospital.name}</h3>
          <p><Icon name="pin" size={14} /> {hospital.address}</p>
        </div>
        <span className="distance">{hospital.distance}</span>
      </div>

      <div className="blood-stock">
        <span>Available units</span>
        <div>
          {bloodTypes.map((type) => (
            <div
              key={type}
              className={(bloodType === type || !bloodType) && hospital.availability[type] ? 'stock active-stock' : 'stock'}
            >
              <b>{type}</b>
              <span>{hospital.availability[type]} units</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hospital-footer">
        <span><Icon name="phone" size={16} /> {hospital.phone}</span>
        <button onClick={() => window.alert(`Hospital: ${hospital.name}\nPhone: ${hospital.phone}`)}>
          Contact <Icon name="arrow" size={15} />
        </button>
      </div>
    </article>
  )
}

export default HospitalCard
