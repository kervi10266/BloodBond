import Icon from './Icon'

function Header({ onOpenDonorForm }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <header className="navbar">
      <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
        <span className="brand-drop"><Icon name="heart" size={17} /></span>
        <span>Blood<span>Bond</span></span>
      </button>
      <nav>
        <button className="nav-active" onClick={() => scrollTo('home')}>Home</button>
        <button onClick={() => scrollTo('search')}>Find Blood</button>
        <button onClick={() => scrollTo('donors')}>Donors</button>
        <button onClick={() => scrollTo('hospitals')}>Hospitals</button>
      </nav>
      <button className="primary-nav" onClick={onOpenDonorForm}>
        <Icon name="heart" size={17} /> Become a Donor
      </button>
    </header>
  )
}

export default Header
