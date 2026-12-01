import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

// Reusable feed for vertical reels
// Props:
// - items: Array of video items { _id, video, description, likeCount, savesCount, foodPartner }
// - onLike: (item) => void | Promise<void>
// - onSave: (item) => void | Promise<void>
// - emptyMessage: string
const ReelFeed = ({ items = [], onLike, onSave, emptyMessage = 'No videos yet.' }) => {
  const videoRefs = useRef(new Map())
  const [likingIds, setLikingIds] = useState(() => new Set())
  const [savingIds, setSavingIds] = useState(() => new Set())
  const [likedById, setLikedById] = useState({})
  const [savedById, setSavedById] = useState({})
  const [likeErrors, setLikeErrors] = useState({})
  const [saveErrors, setSaveErrors] = useState({})

  useEffect(() => {
    setSavedById((current) => {
      const next = { ...current }
      items.forEach((item) => {
        if (item.isSaved) next[item._id] = true
      })
      return next
    })
  }, [items])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (!(video instanceof HTMLVideoElement)) return
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            video.play().catch(() => { /* ignore autoplay errors */ })
          } else {
            video.pause()
          }
        })
      },
      { threshold: [0, 0.25, 0.6, 0.9, 1] }
    )

    videoRefs.current.forEach((vid) => observer.observe(vid))
    return () => observer.disconnect()
  }, [items])

  const setVideoRef = (id) => (el) => {
    if (!el) { videoRefs.current.delete(id); return }
    videoRefs.current.set(id, el)
  }

  const likeItem = async (item) => {
    if (!onLike || likingIds.has(item._id)) return

    setLikingIds((current) => new Set(current).add(item._id))
    setLikeErrors((current) => ({ ...current, [item._id]: '' }))
    try {
      const isLiked = await onLike(item)
      setLikedById((current) => ({ ...current, [item._id]: Boolean(isLiked) }))
    } catch (error) {
      console.error('Unable to update food like:', error)
      setLikeErrors((current) => ({
        ...current,
        [item._id]: error.response?.data?.message || 'Could not update this like. Please try again.',
      }))
    } finally {
      setLikingIds((current) => {
        const next = new Set(current)
        next.delete(item._id)
        return next
      })
    }
  }

  const saveItem = async (item) => {
    if (!onSave || savingIds.has(item._id)) return

    setSavingIds((current) => new Set(current).add(item._id))
    setSaveErrors((current) => ({ ...current, [item._id]: '' }))
    try {
      const isSaved = await onSave(item)
      setSavedById((current) => ({ ...current, [item._id]: Boolean(isSaved) }))
    } catch (error) {
      console.error('Unable to update saved food:', error)
      setSaveErrors((current) => ({
        ...current,
        [item._id]: error.response?.data?.message || 'Could not update this saved dish. Please try again.',
      }))
    } finally {
      setSavingIds((current) => {
        const next = new Set(current)
        next.delete(item._id)
        return next
      })
    }
  }

  return (
    <div className="reels-page">
      <div className="reels-feed" role="list">
        {items.length === 0 && (
          <div className="empty-state">
            <p>{emptyMessage}</p>
          </div>
        )}

        {items.map((item) => (
          <section key={item._id} className="reel" role="listitem">
            <video
              ref={setVideoRef(item._id)}
              className="reel-video"
              src={item.video}
              muted
              playsInline
              loop
              preload="metadata"
            />

            <div className="reel-overlay">
              <div className="reel-overlay-gradient" aria-hidden="true" />
              <div className="reel-actions">
                <div className="reel-action-group">
                  <button
                    onClick={() => likeItem(item)}
                    className={`reel-action${likedById[item._id] ? ' is-liked' : ''}`}
                    disabled={!onLike || likingIds.has(item._id)}
                    aria-label={likedById[item._id] ? 'Unlike' : 'Like'}
                    aria-pressed={Boolean(likedById[item._id])}
                    aria-busy={likingIds.has(item._id)}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
                    </svg>
                  </button>
                  <div className="reel-action__count">{item.likeCount ?? item.likesCount ?? item.likes ?? 0}</div>
                </div>

                <div className="reel-action-group">
                  <button
                    className="reel-action"
                    onClick={() => saveItem(item)}
                    disabled={!onSave || savingIds.has(item._id)}
                    aria-label={savingIds.has(item._id) ? 'Updating saved dish' : savedById[item._id] ? 'Remove saved dish' : 'Save dish'}
                    aria-pressed={Boolean(savedById[item._id])}
                    aria-busy={savingIds.has(item._id)}
                    data-saved={Boolean(savedById[item._id])}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
                    </svg>
                  </button>
                  <div className="reel-action__count">{item.savesCount ?? item.bookmarks ?? item.saves ?? 0}</div>
                </div>

              </div>

              <div className="reel-content">
                <p className="reel-description" title={item.description}>{item.description}</p>
                {likeErrors[item._id] && <p className="reel-save-error" role="alert">{likeErrors[item._id]}</p>}
                {saveErrors[item._id] && <p className="reel-save-error" role="alert">{saveErrors[item._id]}</p>}
                {item.foodPartner && (
                  <Link className="reel-btn" to={"/food-partner/" + item.foodPartner} aria-label="Visit store">Visit store</Link>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export default ReelFeed
