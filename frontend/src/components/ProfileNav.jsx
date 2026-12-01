import { Link } from 'react-router-dom'
import '../styles/profile-nav.css'

const ProfileNav = () => (
  <nav className="profile-nav" aria-label="Main navigation">
    <Link to="/">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m10 8 6 4-6 4z" /></svg>
      <span>Reels</span>
    </Link>
    <Link to="/saved">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" /></svg>
      <span>Saved</span>
    </Link>
  </nav>
)

export default ProfileNav
