import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/create-food.css'

const categories = ['Main Course', 'Appetizer', 'Dessert', 'Beverage', 'Snack']
const dietaryOptions = ['Pure Veg', 'Vegan', 'Gluten-free', 'Contains nuts']
const sampleAvatar =
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=160&q=80'
const sampleDish =
  'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85'
const spiceLevels = ['Mild', 'Medium', 'Hot', 'Extra hot']

function CreateFood() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [isChefSpecial, setIsChefSpecial] = useState(false)
  const [price, setPrice] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [prepTime, setPrepTime] = useState('')
  const [dietaryTags, setDietaryTags] = useState([])
  const [spiceLevel, setSpiceLevel] = useState(1)
  const [videoFile, setVideoFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const videoURL = useMemo(
    () => (videoFile ? URL.createObjectURL(videoFile) : ''),
    [videoFile],
  )

  useEffect(() => {
    return () => {
      if (videoURL) URL.revokeObjectURL(videoURL)
    }
  }, [videoURL])

  const handleVideo = (file) => {
    if (!file) return
    if (!file.type.startsWith('video/')) {
      setFileError('Choose a video file to preview your reel.')
      return
    }

    setVideoFile(file)
    setFileError('')
    setSubmitError('')
  }

  const toggleDietaryTag = (tag) => {
    setDietaryTags((currentTags) =>
      currentTags.includes(tag)
        ? currentTags.filter((currentTag) => currentTag !== tag)
        : [...currentTags, tag],
    )
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    handleVideo(event.dataTransfer.files[0])
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')

    if (!videoFile) {
      setFileError('Add a video before publishing your food reel.')
      return
    }

    const foodDetails = [
      `Category: ${category}`,
      `Price: ${currency} ${Number(price).toFixed(2)}`,
      `Preparation time: ${prepTime} minutes`,
      `Dietary: ${dietaryTags.length ? dietaryTags.join(', ') : 'Not specified'}`,
      `Spice level: ${spiceLevels[spiceLevel]}`,
      ...(isChefSpecial ? ['Chef special'] : []),
    ]
    const foodDescription = `${description.trim()}\n\n${foodDetails.join('\n')}`
    const formData = new FormData()
    formData.append('name', name.trim())
    formData.append('description', foodDescription)
    formData.append('video', videoFile)

    setIsSubmitting(true)
    try {
      const response = await fetch('http://localhost:3000/api/food', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      })

      if (!response.ok) {
        const result = await response.json().catch(() => ({}))
        throw new Error(result.message || 'Unable to publish your food reel.')
      }

      navigate('/')
    } catch (error) {
      console.error('Failed to publish food reel:', error)
      setSubmitError(error.message || 'Unable to publish your food reel. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const canSubmit =
    name.trim().length > 0 &&
    description.trim().length > 0 &&
    Number(price) > 0 &&
    Number(prepTime) > 0 &&
    videoFile &&
    !isSubmitting

  return (
    <main className="create-food-page">
      <header className="studio-header">
        <a className="studio-brand" href="/" aria-label="CraveCast home">
          <span className="studio-brand-mark" aria-hidden="true">C</span>
          <span>CraveCast</span>
          <span className="studio-brand-divider" />
          <span className="studio-brand-context">Partner Studio</span>
        </a>
        <div className="studio-account">
          <span className="studio-account-copy">
            <strong>The Local Fork Bistro</strong>
            <span>Sample chef profile</span>
          </span>
          <img src={sampleAvatar} alt="Sample chef profile" />
        </div>
      </header>

      <section className="create-food-main">
        <div className="create-food-heading">
          <div>
            <p className="studio-eyebrow">PARTNER STUDIO</p>
            <h1>Create a food reel</h1>
            <p className="studio-subtitle">
              Share the story behind your dish and make someone&apos;s next meal memorable.
            </p>
          </div>
          <span className="studio-step-badge"><span /> New reel</span>
        </div>

        <div className="create-food-layout">
          <section className="reel-column" aria-labelledby="video-section-title">
            <div className="studio-section-heading">
              <div>
                <span className="studio-step-number">01</span>
                <div>
                  <h2 id="video-section-title">Your video</h2>
                  <p>Upload a vertical clip for the best experience.</p>
                </div>
              </div>
              <span className="studio-required-note">REQUIRED</span>
            </div>

            <div
              className={`video-upload-zone${isDragging ? ' is-dragging' : ''}${videoFile ? ' has-video' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  fileInputRef.current?.click()
                }
              }}
              onDragOver={(event) => {
                event.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false)
              }}
              onDrop={handleDrop}
              aria-describedby="video-help"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                hidden
                onClick={(event) => event.stopPropagation()}
                onChange={(event) => {
                  handleVideo(event.target.files[0])
                  event.target.value = ''
                }}
              />
              <span className="upload-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15v4h14v-4" />
                </svg>
              </span>
              <strong>{videoFile ? 'Replace your video' : 'Drop your video here'}</strong>
              <span className="upload-zone-subtitle">or click to browse your files</span>
              <span className="upload-zone-format">MP4, MOV, or WEBM</span>
              {videoFile && <span className="upload-file-name">{videoFile.name}</span>}
            </div>
            <p className="video-help" id="video-help">
              A vertical 9:16 video works best in the reel feed.
            </p>
            {fileError && <p className="form-message form-message-error" role="alert">{fileError}</p>}

            <div className="preview-heading">
              <div>
                <span className="preview-live-dot" />
                <h2>Live preview</h2>
              </div>
              <span>REEL VIEW</span>
            </div>
            <div className="reel-preview-wrap">
              <div className="reel-preview">
                {videoURL ? (
                  <video
                    className="reel-preview-media"
                    src={videoURL}
                    poster={sampleDish}
                    controls
                    playsInline
                    aria-label="Preview of your food reel video"
                  />
                ) : (
                  <img
                    className="reel-preview-media"
                    src={sampleDish}
                    alt="Sample dish shown while waiting for a video upload"
                  />
                )}
                <div className="reel-preview-shade" />
                <div className="reel-preview-top">
                  <span className="preview-demo-badge">SAMPLE PROFILE</span>
                  <span className="preview-more" aria-hidden="true">•••</span>
                </div>
                {!videoURL && (
                  <div className="preview-empty-state">
                    <span className="preview-play-icon" aria-hidden="true">▶</span>
                    <span>Your video preview appears here</span>
                  </div>
                )}
                <div className="reel-preview-caption">
                  <div className="preview-creator">
                    <img src={sampleAvatar} alt="" />
                    <strong>The Local Fork Bistro</strong>
                    <span className="preview-follow">Follow</span>
                  </div>
                  <h3>{name.trim() || 'Your delicious dish'}</h3>
                  <p>{description.trim() || 'Your dish description will show up here.'}</p>
                  <div className="preview-meta">
                    <span>{category}</span>
                    <span>{Number(price) > 0 ? `${currency} ${Number(price).toFixed(2)}` : 'Add a price'}</span>
                    <span>{Number(prepTime) > 0 ? `${prepTime} min` : 'Prep time'}</span>
                  </div>
                  {(dietaryTags.length > 0 || isChefSpecial) && (
                    <div className="preview-tags">
                      {isChefSpecial && <span>Chef special</span>}
                      {dietaryTags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  )}
                </div>
                <div className="preview-side-actions" aria-hidden="true">
                  <span>♡<small>Like</small></span>
                  <span>▢<small>Comment</small></span>
                  <span>↗<small>Share</small></span>
                </div>
              </div>
            </div>
            <p className="preview-disclaimer">Preview uses a sample chef profile and photo.</p>
          </section>

          <section className="details-column" aria-labelledby="details-section-title">
            <div className="studio-section-heading">
              <div>
                <span className="studio-step-number">02</span>
                <div>
                  <h2 id="details-section-title">Dish details</h2>
                  <p>Give your food reel the details it deserves.</p>
                </div>
              </div>
              <span className="studio-required-note">REQUIRED FIELDS *</span>
            </div>

            <form className="food-details-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <div className="field-label-row">
                  <label htmlFor="food-name">Dish name <span>*</span></label>
                  <span className="field-counter">{name.length}/60</span>
                </div>
                <input
                  id="food-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value.slice(0, 60))}
                  placeholder="e.g. Truffle Mushroom Risotto"
                  maxLength={60}
                  required
                />
              </div>

              <fieldset className="form-field category-field">
                <legend>Category <span>*</span></legend>
                <div className="category-options">
                  {categories.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`category-chip${category === item ? ' is-selected' : ''}`}
                      onClick={() => setCategory(item)}
                      aria-pressed={category === item}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="chef-special-toggle">
                <span className="toggle-copy">
                  <strong>Chef&apos;s special</strong>
                  <small>Mark this dish as a signature pick.</small>
                </span>
                <input
                  type="checkbox"
                  checked={isChefSpecial}
                  onChange={(event) => setIsChefSpecial(event.target.checked)}
                />
                <span className="toggle-track" aria-hidden="true"><span /></span>
              </label>

              <div className="form-two-column">
                <div className="form-field">
                  <label htmlFor="food-price">Price <span>*</span></label>
                  <div className="price-input-wrap">
                    <select
                      id="food-currency"
                      value={currency}
                      onChange={(event) => setCurrency(event.target.value)}
                      aria-label="Currency"
                    >
                      <option value="USD">$ USD</option>
                      <option value="INR">₹ INR</option>
                      <option value="EUR">€ EUR</option>
                      <option value="GBP">£ GBP</option>
                    </select>
                    <input
                      id="food-price"
                      name="price"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={price}
                      onChange={(event) => setPrice(event.target.value)}
                      placeholder="0.00"
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="food-prep-time">Prep time <span>*</span></label>
                  <div className="prep-time-wrap">
                    <input
                      id="food-prep-time"
                      name="prepTime"
                      type="number"
                      min="1"
                      step="1"
                      value={prepTime}
                      onChange={(event) => setPrepTime(event.target.value)}
                      placeholder="e.g. 25"
                      required
                    />
                    <span>min</span>
                  </div>
                </div>
              </div>

              <div className="form-field">
                <div className="field-label-row">
                  <label htmlFor="food-description">Description <span>*</span></label>
                  <span className="field-counter">{description.length}/200</span>
                </div>
                <textarea
                  id="food-description"
                  name="description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value.slice(0, 200))}
                  placeholder="What makes this dish special? Tell its story..."
                  maxLength={200}
                  rows={4}
                  required
                />
              </div>

              <fieldset className="form-field dietary-field">
                <legend>Dietary preferences <span className="optional-label">OPTIONAL</span></legend>
                <div className="dietary-options">
                  {dietaryOptions.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`dietary-chip${dietaryTags.includes(tag) ? ' is-selected' : ''}`}
                      onClick={() => toggleDietaryTag(tag)}
                      aria-pressed={dietaryTags.includes(tag)}
                    >
                      <span aria-hidden="true">{dietaryTags.includes(tag) ? '✓' : '+'}</span>
                      {tag}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="form-field spice-field">
                <legend>Flavor &amp; spice level</legend>
                <div className="spice-label-row">
                  <span>Mild</span>
                  <strong>{spiceLevels[spiceLevel]}</strong>
                  <span>Extra hot</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={spiceLevels.length - 1}
                  step="1"
                  value={spiceLevel}
                  onChange={(event) => setSpiceLevel(Number(event.target.value))}
                  aria-label={`Spice level: ${spiceLevels[spiceLevel]}`}
                  style={{ '--spice-progress': `${(spiceLevel / (spiceLevels.length - 1)) * 100}%` }}
                />
              </fieldset>

              {submitError && <p className="form-message form-message-error" role="alert">{submitError}</p>}
              <button className="publish-food-button" type="submit" disabled={!canSubmit}>
                {isSubmitting ? 'Publishing reel…' : 'Publish food reel'}
                {!isSubmitting && <span aria-hidden="true">↗</span>}
              </button>
              <p className="publish-note">Your dish details are included with the reel description.</p>
            </form>
          </section>
        </div>
      </section>
      <footer className="studio-footer">
        <span>© 2024 CraveCast</span>
        <span>Made for the love of food <span aria-hidden="true">♥</span></span>
      </footer>
    </main>
  )
}

export default CreateFood
