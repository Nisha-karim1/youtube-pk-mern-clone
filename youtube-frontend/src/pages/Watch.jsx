import { useState } from "react";
import { ThumbsUp, Share2, CheckCircle2 } from "lucide-react";

export default function Watch({ video, onBack }) {
  const [likes, setLikes] = useState(1240);
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [comments, setComments] = useState([
    "MashaAllah, very clean and helpful tutorial!",
    "Waiting for the next part.",
  ]);
  const [commentInput, setCommentInput] = useState("");

  function toggleLike() {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  }

  function addComment(e) {
    e.preventDefault();
    if (!commentInput.trim()) return;
    setComments([commentInput, ...comments]);
    setCommentInput("");
  }

  return (
    <div style={{ maxWidth: 920 }}>
      <button
        className="action-btn"
        onClick={onBack}
        style={{ marginBottom: 14 }}
      >
        ← Back to Home
      </button>

      <video className="player" src={video.video} controls autoPlay />
      <h2 style={{ marginTop: 14, fontSize: 20 }}>{video.title}</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          margin: "12px 0",
          paddingBottom: 14,
          borderBottom: "1px solid #e5e5e5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            className="channel-avatar"
            style={{ background: video.avatarColor }}
          >
            {video.channel[0]}
          </div>
          <div>
            <div style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
              {video.channel}
              {video.verified && <CheckCircle2 size={14} color="#606060" />}
            </div>
            <div style={{ fontSize: 12, color: "#606060" }}>1.2M subscribers</div>
          </div>
          <button
            className={`action-btn ${subscribed ? "" : "dark"}`}
            onClick={() => setSubscribed(!subscribed)}
          >
            {subscribed ? "Subscribed" : "Subscribe"}
          </button>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button className="action-btn" onClick={toggleLike}>
            <ThumbsUp size={15} style={{ marginRight: 6, verticalAlign: "middle" }} />
            {likes}
          </button>
          <button className="action-btn">
            <Share2 size={15} style={{ marginRight: 6, verticalAlign: "middle" }} />
            Share
          </button>
        </div>
      </div>

      <div
        style={{
          background: "#f2f2f2",
          padding: 12,
          borderRadius: 10,
          fontSize: 14,
          marginBottom: 18,
        }}
      >
        <strong>
          {video.views} • {video.time}
        </strong>
        <p style={{ marginTop: 4, color: "#333" }}>
          Frontend YouTube Clone built with React & Vite.
        </p>
      </div>

      <h4 style={{ marginBottom: 10 }}>{comments.length} Comments</h4>
      <form
        onSubmit={addComment}
        style={{ display: "flex", gap: 10, marginBottom: 16 }}
      >
        <input
          style={{
            flex: 1,
            border: "none",
            borderBottom: "1px solid #cccccc",
            padding: "8px 4px",
            outline: "none",
            fontSize: 14,
          }}
          placeholder="Add a comment..."
          value={commentInput}
          onChange={(e) => setCommentInput(e.target.value)}
        />
        <button className="action-btn dark" type="submit">
          Comment
        </button>
      </form>

      {comments.map((c, i) => (
        <div
          key={i}
          style={{
            padding: "10px 0",
            borderBottom: "1px solid #eeeeee",
            fontSize: 14,
          }}
        >
          <strong>User</strong>
          <p style={{ marginTop: 3, color: "#222" }}>{c}</p>
        </div>
      ))}
    </div>
  );
}
