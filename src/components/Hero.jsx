import Icon from './Icon'

function Hero({
  bloodType,
  location,
  bloodTypes,
  onBloodTypeChange,
  onLocationChange,
  onSearch,
  onOpenDonorForm,
}) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow"><span /> Every donation saves lives</span>
        <h1>Find blood.<br /><em>Save a life.</em></h1>
        <p>Connect with nearby hospitals and registered blood donors in your area. Every search could make the difference.</p>
        <div className="hero-actions">
          <button className="primary" onClick={() => scrollTo('search')}>Find Blood Now <Icon name="arrow" size={18} /></button>
          <button className="secondary" onClick={onOpenDonorForm}>Become a Donor</button>
        </div>
      </div>

      <div className="hero-search" id="search">
        <div className="search-heading">
          <div className="search-icon"><Icon name="search" size={22} /></div>
          <div><h2>Find Blood Near You</h2><p>Search available blood at local hospitals</p></div>
        </div>
        <form onSubmit={onSearch}>
          <label>
            <span>Blood type</span>
            <select value={bloodType} onChange={(event) => onBloodTypeChange(event.target.value)}>
              <option value="">Select blood type</option>
              {bloodTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
          </label>
          <label>
            <span>Your location</span>
            <div className="input-wrap">
              <Icon name="pin" size={17} />
              <input value={location} onChange={(event) => onLocationChange(event.target.value)} placeholder="City or state" />
            </div>
          </label>
          <button className="search-button" type="submit">
            <Icon name="search" size={18} /> Search Blood
          </button>
        </form>
      </div>
    </section>
  )
}

export default Hero
