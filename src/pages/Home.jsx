import { useEffect, useState } from "react";
import { API, API_ORIGIN } from "../services/api";
import Navbar from "../components/Navbar";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await API.get("/videos");
        setVideos(res.data);
      } catch (err) {
        console.error("Error fetching videos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  const getVideoUrl = (video) => {
    if (video.videoUrl) {
      if (video.videoUrl.startsWith("http")) {
        return video.videoUrl;
      }
      return API_ORIGIN ? API_ORIGIN + video.videoUrl : video.videoUrl;
    }
    return (API_ORIGIN || "") + "/uploads/" + video.filename;
  };

  return (
    <div className="home-container">
      <Navbar />
      
      <div className="home-content">
        <h1 className="welcome-text">Welcome to VideoHub</h1>
        <p className="subtitle">Your personal video collection</p>
        
        {loading ? (
          <div className="loading">Loading videos...</div>
        ) : videos.length === 0 ? (
          <div className="empty-state">
            <p>No videos yet. Start uploading to build your collection!</p>
          </div>
        ) : (
          <div className="video-grid-horizontal">
            {videos.map((video) => (
              <VideoCard key={video._id} video={video} getVideoUrl={getVideoUrl} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const VideoCard = ({ video, getVideoUrl }) => {
  return (
    <div className="video-card-horizontal">
      <div className="video-wrapper-horizontal">
        <video
          className="video-player-horizontal"
          src={getVideoUrl(video)}
          controls
          preload="metadata"
        />
      </div>
      <div className="video-info-horizontal">
        <h3 className="video-title-horizontal">{video.title}</h3>
        <span className="video-date-horizontal">
          {new Date(video.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default Home;
