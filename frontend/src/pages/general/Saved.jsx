import React, { useEffect, useState } from 'react'
import '../../styles/reels.css'
import axios from 'axios'
import ReelFeed from '../../components/ReelFeed'

const Saved = () => {
    const [ videos, setVideos ] = useState([])
    const [ loadError, setLoadError ] = useState('')

    useEffect(() => {
        axios.get("http://localhost:3000/api/food/save", { withCredentials: true })
            .then(response => {
                const savedFoods = (response.data.savedFoods || [])
                    .filter((item) => item.food)
                    .map((item) => ({
                        _id: item.food._id,
                        video: item.food.video,
                        description: item.food.description,
                        likeCount: item.food.likeCount,
                        savesCount: item.food.savesCount,
                        foodPartner: item.food.foodPartner,
                        isSaved: true,
                    }))
                setVideos(savedFoods)
            })
            .catch((error) => {
                if (error.response?.status === 404) {
                    setVideos([])
                    return
                }
                console.error('Unable to load saved foods:', error)
                setLoadError(error.response?.data?.message || 'Could not load saved dishes. Please try again.')
            })
    }, [])

    const likeSavedFood = async (item) => {
        const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item._id }, { withCredentials: true })
        const isLiked = Boolean(response.data.like)
        const countChange = isLiked ? 1 : -1

        setVideos((prev) => prev.map((video) => video._id === item._id
            ? { ...video, likeCount: Math.max(0, (Number(video.likeCount) || 0) + countChange) }
            : video))
        return isLiked
    }

    const removeSaved = async (item) => {
        const response = await axios.post("http://localhost:3000/api/food/save", { foodId: item._id }, { withCredentials: true })
        if (response.data.save) return true
        setVideos((prev) => prev.filter((video) => video._id !== item._id))
        return false
    }

    return (
        <ReelFeed
            items={videos}
            onLike={likeSavedFood}
            onSave={removeSaved}
            emptyMessage={loadError || "No saved videos yet."}
        />
    )
}

export default Saved
