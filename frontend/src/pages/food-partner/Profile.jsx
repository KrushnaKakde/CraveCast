import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import ProfileNav from '../../components/ProfileNav'
import '../../styles/profile.css'

const profileAvatar =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB5WTNgN_qJsz52mh_qbFr9y0DAgIjCKj8ZWCZEPTlSIipwLmHQIXTakdJ3NXddEJbsGU9Vxq6PszH7qUOP3vb0eLLr-zcJwRvgxguniDSMPrV7hGLgBL_wy0vN_D1eJI2at-NrPPZ2XKlfgeVu4ylF9xGMCf66P_MXooYpdaGsTAS8ceSJhzZUlsMWiaFlnjSvBgPDKWbzCcpS_R0NXiflA9wdffh5Ze0RHOS9V3KegidFvI3fgxMolQ'

const foodPosters = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDxxlwTL4k9N9ZLPwUoeozsPRJwSKbeB2K3aUN_ioyM_REJAqAi6gZ1l_QDA4vM6qTLCzB_koCAOCTqcWRngJp89_FCI5pbVWUW03wkOHBW5jxcCMBsnf5jM_Oy9R8rg-pXNEIcODCfXG7zoZgC5Mzcpz1VW3OFm2tT_hF9LYfmYF_z5gqfHhWxC6ZGnUqfIlEZKVtGoM8sEU8PBp7BmpTXFx2E3KVTO1Hu1nqrrJeKH1Wt0L0kcMFaSQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCnRZm_W3OOr6Vs7vxf49gNJXloC0f0MSnTaxOWUalZXkQ9WYpT_1zyWsye4_ZBjLZVi989ZkL2htOTq5HL1UN7A9sx74rQDl3WvwqALBbBWpZPrXNfuFnmXrX2V5c2ccz4HroIRCBH3gGL2yWc0Z1iYWXfvTrFkK2th1EsZtpHFUtlniEw60v91sxfzyiZTOo3Zg1r3aZODBOQom1PWVUYhw0qyg7T_ffbi17FuZj45fx3jzObIbMGvQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCGn3KsXB43_z9Fn_NjIO3NVjmDG3dn7NDhIMBLM3r7OJiFd0keVnASYKv2hQ3qiBk4S-qh2q6_9DZ0CIK4uLJc3OZaT8uMrerMGgwLlRKIDI4RjOIUOWTxKFhSAgn_9QLoa9Lcy84qxchcYMFftfe5Iza9bboARuoivb7nytlCaXjMAy0lVU8ilB74OWuWNbKa0ySH5HsRqPqcRsETTWu5xpDr54lHLbhVOz9ZRG9_Z542u-3ZjaMsvw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAXupyGGRIeaXKIDfmG5TW17FHpFVuUfCxs6BO0ecbHqvmtkYtQtups2XpWN-Bdb_VSLl70Bo35FsdD1LvCV1w7nHQlb6GLm4PD7jjcZqW8Dt92QcDtWDkV4mtZ_OI2D-4M6INju5E9KQwADRl0DAIflMWCdm3dOnIqow-qBTiwdH5AQGlBrHFCton_9G5Jk94UWoFjc9sb1AzChKXFqRTobSLA4IlAgxNauKv9CE_6QEFI--jAvBF7rw',
]

function parseDishDescription(rawDescription = '') {
  const marker = '\n\nCategory: '
  const metadataStart = rawDescription.lastIndexOf(marker)

  if (metadataStart < 0) {
    return { description: rawDescription, category: '', price: '', prepTime: '', chefSpecial: false }
  }

  const description = rawDescription.slice(0, metadataStart).trim()
  const metadata = rawDescription.slice(metadataStart + 2).split(/\r?\n/)
  const valueFor = (label) =>
    metadata.find((line) => line.toLowerCase().startsWith(`${label.toLowerCase()}:`))
      ?.slice(label.length + 1)
      .trim() ?? ''

  const dietary = valueFor('Dietary')
  const priceValue = valueFor('Price')
  const priceMatch = priceValue.match(/^([A-Z]{3})\s+([\d,.]+)$/)
  const currencySymbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£' }
  const formattedPrice = priceMatch
    ? `${currencySymbols[priceMatch[1]] || `${priceMatch[1]} `}${Number(priceMatch[2]).toLocaleString(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })}`
    : priceValue
  const prepTime = valueFor('Preparation time').replace(/\s*(?:minutes?|mins?)$/i, '').trim()

  return {
    description,
    category: valueFor('Category'),
    price: formattedPrice,
    prepTime,
    dietary: dietary && dietary !== 'Not specified' ? dietary : '',
    spiceLevel: valueFor('Spice level'),
    chefSpecial: metadata.some((line) => line.trim().toLowerCase() === 'chef special'),
  }
}

function ProfileStat({ icon, label, value, accent }) {
  return (
    <div className="partner-stat">
      <span className={`partner-stat-icon ${accent}`} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          {icon === 'meals' ? (
            <>
              <path d="M5 9h12a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z" />
              <path d="M17 10h3a2 2 0 0 1 0 4h-4M6 18h13M9 6V4m4 2V3" />
            </>
          ) : (
            <>
              <circle cx="9" cy="8" r="3" />
              <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 5" />
            </>
          )}
        </svg>
      </span>
      <strong>{value ?? '—'}</strong>
      <span>{label}</span>
    </div>
  )
}

function FoodReelCard({ item, index, onUpdate }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [actionError, setActionError] = useState('')
  const [actionInProgress, setActionInProgress] = useState('')
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const details = parseDishDescription(item.description)

  const togglePlayback = async () => {
    const video = videoRef.current
    if (!video) return

    setActionError('')
    if (video.paused) {
      try {
        await video.play()
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Unable to play food reel:', error)
          setActionError('This reel could not be played right now.')
        }
      }
    } else {
      video.pause()
    }
  }

  const updateCount = async (action) => {
    if (actionInProgress) return

    setActionInProgress(action)
    setActionError('')
    try {
      const response = await axios.post(
        `http://localhost:3000/api/food/${action}`,
        { foodId: item._id },
        { withCredentials: true },
      )
      const isActive = Boolean(response.data[action])
      const countKey = action === 'like' ? 'likeCount' : 'savesCount'
      const currentCount = Number(item[countKey]) || 0
      const count = Math.max(0, currentCount + (isActive ? 1 : -1))
      onUpdate(item._id, countKey, count)
      if (action === 'like') setIsLiked(isActive)
      else setIsSaved(isActive)
    } catch (error) {
      console.error(`Unable to ${action} food reel:`, error)
      const message = error.response?.status === 401
        ? 'Sign in to a user account to like or save dishes.'
        : error.response?.data?.message ||
          `Could not ${action === 'like' ? 'like' : 'save'} this reel. Please try again.`
      setActionError(message)
    } finally {
      setActionInProgress('')
    }
  }

  const priceAndPrep = [details.price, details.prepTime && `${details.prepTime} min prep`]
    .filter(Boolean)
    .join(' • ')

  return (
    <article className="partner-reel-card">
      <div className="partner-reel-media">
        {item.video ? (
          <video
            ref={videoRef}
            src={item.video}
            poster={foodPosters[index % foodPosters.length]}
            muted
            playsInline
            loop
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            aria-label={`${item.name || 'Food'} reel`}
          />
        ) : (
          <img
            src={foodPosters[index % foodPosters.length]}
            alt={`${item.name || 'Food'} dish`}
          />
        )}
        <div className="partner-reel-scrim" aria-hidden="true" />
        <span className={`partner-reel-badge${details.chefSpecial ? ' is-special' : ''}`}>
          {details.chefSpecial ? 'Chef Special' : details.category || 'Food Reel'}
        </span>
        {item.video && (
          <button
            className={`partner-reel-play${isPlaying ? ' is-playing' : ''}`}
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? `Pause ${item.name || 'food'} reel` : `Play ${item.name || 'food'} reel`}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM15 5h3v14h-3z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            )}
          </button>
        )}
        <div className="partner-reel-caption">
          <div>
            <h3>{item.name || 'Untitled dish'}</h3>
            <p>{priceAndPrep || details.description || 'Watch this dish come to life.'}</p>
          </div>
        </div>
      </div>
      <div className="partner-reel-footer">
        <button className="partner-watch-button" type="button" onClick={togglePlayback} disabled={!item.video}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {isPlaying ? <path d="M8 5h3v14H8zM15 5h3v14h-3z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
          {item.video ? (isPlaying ? 'Pause Reel' : 'Watch Reel') : 'Video unavailable'}
        </button>
        <div className="partner-reel-actions">
          <div className="partner-reel-action">
            <button
              className={isLiked ? 'is-active' : ''}
              type="button"
              onClick={() => updateCount('like')}
              disabled={Boolean(actionInProgress)}
              aria-label={isLiked ? 'Unlike reel' : 'Like reel'}
              aria-pressed={isLiked}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8z" /></svg>
            </button>
            <span aria-label={`${item.likeCount ?? 0} likes`}>
              {Number(item.likeCount ?? 0).toLocaleString()}
            </span>
          </div>
          <div className="partner-reel-action">
            <button
              className={isSaved ? 'is-active' : ''}
              type="button"
              onClick={() => updateCount('save')}
              disabled={Boolean(actionInProgress)}
              aria-label={isSaved ? 'Remove saved dish' : 'Save dish'}
              aria-pressed={isSaved}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" /></svg>
            </button>
            <span aria-label={`${item.savesCount ?? 0} saves`}>
              {Number(item.savesCount ?? 0).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
      {actionError && <p className="partner-card-error" role="alert">{actionError}</p>}
      {details.dietary && <span className="partner-reel-dietary">{details.dietary}</span>}
    </article>
  )
}

function Profile() {
  const { id } = useParams()
  const [profile, setProfile] = useState(null)
  const [videos, setVideos] = useState([])
  const [loadState, setLoadState] = useState('loading')
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let isCurrent = true
    setLoadState('loading')
    setLoadError('')
    setProfile(null)
    setVideos([])

    axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
      .then((response) => {
        if (!isCurrent) return
        const partner = response.data.foodPartner
        setProfile(partner)
        setVideos(Array.isArray(partner.foodItems) ? partner.foodItems : [])
        setLoadState('success')
      })
      .catch((error) => {
        console.error('Unable to load food partner profile:', error)
        if (!isCurrent) return
        setLoadError(
          error.response?.data?.message || 'We could not load this kitchen profile. Please try again.',
        )
        setLoadState('error')
      })

    return () => {
      isCurrent = false
    }
  }, [id])

  const updateFoodCount = (foodId, field, value) => {
    setVideos((currentVideos) =>
      currentVideos.map((video) => video._id === foodId ? { ...video, [field]: value } : video),
    )
  }

  return (
    <div className="partner-profile-page">
      <main className="partner-profile-main">
        <section className="partner-hero-card" aria-label="Kitchen profile">
          <div className="partner-hero-glow partner-hero-glow-green" aria-hidden="true" />
          <div className="partner-hero-glow partner-hero-glow-red" aria-hidden="true" />
          <div className="partner-hero-content">
            <div className="partner-identity">
              <div className="partner-avatar-wrap">
                <img
                  className="partner-avatar"
                  src={profileAvatar}
                  alt={`${profile?.name || 'Food partner'} profile`}
                />
                <span className="partner-avatar-check" title="CraveCast partner profile">
                  <span aria-hidden="true">C</span>
                </span>
              </div>
              <div className="partner-identity-details">
                <div className="partner-title-row">
                  <h1>{profile?.name || 'Food Partner'}</h1>
                  <span className="partner-active-badge"><span /> Food Partner</span>
                </div>
                {profile?.address && (
                  <div className="partner-address">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                    <span title={profile.address}>{profile.address}</span>
                  </div>
                )}
                <p className="partner-tagline">A local food partner on CraveCast</p>
              </div>
            </div>

            <div className="partner-stats">
              <ProfileStat icon="meals" label="Total Meals" value={videos.length.toLocaleString()} accent="stat-red" />
              <ProfileStat icon="people" label="Customers Served" value={profile?.customersServed?.toLocaleString()} accent="stat-green" />
            </div>
          </div>
        </section>

        <section className="partner-food-section" aria-labelledby="partner-food-heading">
          <div className="partner-section-tabs">
            <h2 id="partner-food-heading">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="15" height="15" rx="2" /><path d="m9 9 5 3-5 3zM7 2h14a2 2 0 0 1 2 2v14" /></svg>
              Food Reels &amp; Dishes
              <span className="partner-reel-total">{videos.length}</span>
            </h2>
          </div>

          {loadState === 'loading' && (
            <div className="partner-profile-message" role="status">Loading kitchen profile…</div>
          )}
          {loadState === 'error' && (
            <div className="partner-profile-message is-error" role="alert">{loadError}</div>
          )}
          {loadState === 'success' && videos.length === 0 && (
            <div className="partner-profile-message">
              <strong>No food reels yet</strong>
              <span>This kitchen&apos;s dishes will appear here when they are published.</span>
            </div>
          )}
          {loadState === 'success' && videos.length > 0 && (
            <div className="partner-reel-grid">
              {videos.map((item, index) => (
                <FoodReelCard
                  key={item._id}
                  item={item}
                  index={index}
                  onUpdate={updateFoodCount}
                />
              ))}
            </div>
          )}
        </section>

        <aside className="partner-kitchen-note">
          <span className="partner-kitchen-note-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M12 3 4.5 6v5c0 5 3.2 8.2 7.5 10 4.3-1.8 7.5-5 7.5-10V6L12 3z" /><path d="m9 12 2 2 4-4" /></svg>
          </span>
          <span>
            <strong>Fresh from {profile?.name || 'our partner kitchens'}</strong>
            <small>Explore the dishes and watch the reels from this CraveCast kitchen.</small>
          </span>
        </aside>
      </main>
      <ProfileNav />
    </div>
  )
}

export default Profile
