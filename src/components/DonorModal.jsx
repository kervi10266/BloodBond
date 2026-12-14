import Icon from './Icon'

function DonorModal({ bloodTypes, hospitals, success, onClose, onSubmit }) {
  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="donor-modal" role="dialog" aria-modal="true" aria-labelledby="donor-form-title">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal-icon"><Icon name="heart" size={25} /></div>
        <span className="section-kicker">Join the community</span>
        <h2 id="donor-form-title">Become a blood donor</h2>
        <p>Register once and help save lives near you.</p>

        {success && <div className="success-message">{success}</div>}

        <form onSubmit={onSubmit}>
          <label>
            Full name
            <input name="name" required placeholder="Enter your full name" />
          </label>
          <div className="form-row">
            <label>
              Blood type
              <select name="type" required defaultValue="">
                <option value="" disabled>Select type</option>
                {bloodTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label>
              City
              <input name="city" required placeholder="Your city" />
            </label>
          </div>
          <label>
            Nearby hospital
            <select name="hospital" required defaultValue="">
              <option value="" disabled>Select a hospital</option>
              {hospitals.map((hospital) => (
                <option key={hospital.id}>{hospital.name}</option>
              ))}
            </select>
          </label>
          <label>
            Phone number
            <input name="phone" required type="tel" placeholder="+91 98765 43210" />
          </label>
          <button className="primary form-submit" type="submit">
            Register as Donor <Icon name="arrow" size={18} />
          </button>
        </form>
      </section>
    </div>
  )
}

export default DonorModal
