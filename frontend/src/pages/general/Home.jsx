import React, { useEffect, useState } from 'react'
import axios from 'axios';
import '../../styles/reels.css'
import ReelFeed from '../../components/ReelFeed'

const Home = () => {
    const [ videos, setVideos ] = useState([])
    // Autoplay behavior is handled inside ReelFeed

    useEffect(() => {
        axios.get("http://localhost:3000/api/food", { withCredentials: true })
            .then(response => {

                console.log(response.data);

                setVideos(response.data.foodItems)
            })
            .catch(() => { /* noop: optionally handle error */ })
    }, [])

    // Using local refs within ReelFeed; keeping map here for dependency parity if needed

    async function likeVideo(item) {
        const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item._id }, {withCredentials: true})
        const isLiked = Boolean(response.data.like)
        const countChange = isLiked ? 1 : -1

        setVideos((prev) => prev.map((video) => video._id === item._id
            ? { ...video, likeCount: Math.max(0, (Number(video.likeCount) || 0) + countChange) }
            : video))
        return isLiked
    }

    async function saveVideo(item) {
        const response = await axios.post("http://localhost:3000/api/food/save", { foodId: item._id }, { withCredentials: true })
        const countChange = response.data.save ? 1 : -1

        setVideos((prev) => prev.map((video) => video._id === item._id
            ? { ...video, savesCount: Math.max(0, (Number(video.savesCount) || 0) + countChange) }
            : video))
        return Boolean(response.data.save)
    }

    return (
        <ReelFeed
            items={videos}
            onLike={likeVideo}
            onSave={saveVideo}
            emptyMessage="No videos available."
        />
    )
}

export default Home