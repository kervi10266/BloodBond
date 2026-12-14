import Icon from './Icon'
import HospitalCard from './HospitalCard'

function HospitalResults({ bloodType, bloodTypes, hospitals }) {
  return (
    <section className="results-section" id="hospitals">
      <div className="section-heading">
        <div>
          <span className="section-kicker">Blood availability</span>
          <h2>{bloodType ? `${bloodType} blood near you` : 'Nearby blood centers'}</h2>
        </div>
        <span className="result-count">{hospitals.length} locations found</span>
      </div>

      {hospitals.length ? (
        <div className="matching-blood-bank-list" aria-label="Matching blood banks">
          {hospitals.map((hospital, index) => (
            <div className="matching-bank-row" key={hospital.id}>
              <span className="match-rank">{String(index + 1).padStart(2, '0')}</span>
              <HospitalCard
                hospital={hospital}
                bloodType={bloodType}
                bloodTypes={bloodTypes}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Icon name="search" size={32} />
          <h3>No matching blood banks found</h3>
          <p>Try another blood type or a nearby city.</p>
        </div>
      )}
    </section>
  )
}

export default HospitalResults
