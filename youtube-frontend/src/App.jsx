import { useState } from "react";
import { MoreVertical, CheckCircle2 } from "lucide-react";
import { VIDEOS, CATEGORIES } from "./data/videos";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Watch from "./pages/Watch";

export default function App() {
  const [videos, setVideos] = useState(VIDEOS);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [menu, setMenu] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Web Development");

  const filtered = videos.filter((v) => {
    const matchCat = category === "All" || v.category === category;
    const matchSearch =
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.channel.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  function addVideo(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item = {
      id: Date.now(),
      title: newTitle,
      channel: "CodeWithNisha",
      verified: true,
      avatarColor: "#7c3aed",
      category: newCategory,
      views: "1 view",
      time: "Just now",
      duration: "09:15",
      thumb: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
      video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    };
    setVideos([item, ...videos]);
    setNewTitle("");
    setShowUpload(false);
  }

  return (
    <div>
      <Navbar
        search={search}
        setSearch={setSearch}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onHome={() => {
          setSelectedVideo(null);
          setCategory("All");
          setMenu("Home");
        }}
        onOpenUpload={() => setShowUpload(true)}
      />

      <div className="layout">
        <Sidebar
          sidebarOpen={sidebarOpen}
          menu={menu}
          setMenu={setMenu}
          onResetVideo={() => setSelectedVideo(null)}
        />

        <main className="main">
          {!selectedVideo ? (
            <>
              {/* Category Chips */}
              <div className="chips-row">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    className={`chip ${category === cat ? "active" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* 3-Column Video Cards */}
              <div className="video-grid">
                {filtered.map((video) => (
                  <div
                    key={video.id}
                    className="video-card"
                    onClick={() => setSelectedVideo(video)}
                  >
                    <div className="thumb-box">
                      <img src={video.thumb} alt={video.title} />
                      <span className="duration-tag">{video.duration}</span>
                    </div>

                    <div className="card-details">
                      <div
                        className="channel-avatar"
                        style={{ background: video.avatarColor }}
                      >
                        {video.channel[0]}
                      </div>

                      <div className="card-text">
                        <h4 className="card-title">{video.title}</h4>
                        <div className="card-channel">
                          <span>{video.channel}</span>
                          {video.verified && (
                            <CheckCircle2 size={13} color="#606060" />
                          )}
                        </div>
                        <div className="card-stats">
                          {video.views} • {video.time}
                        </div>
                      </div>

                      <MoreVertical size={18} color="#606060" />
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <Watch
              video={selectedVideo}
              onBack={() => setSelectedVideo(null)}
            />
          )}
        </main>
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="modal-bg" onClick={() => setShowUpload(false)}>
          <form
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
            onSubmit={addVideo}
          >
            <h3>Upload Video</h3>
            <input
              placeholder="Video title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            >
              {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button className="action-btn dark" type="submit">
              Publish
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
