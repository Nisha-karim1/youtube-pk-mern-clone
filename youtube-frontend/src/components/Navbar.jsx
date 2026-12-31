import { Menu, Search, Mic, Plus, Bell, X } from "lucide-react";

export default function Navbar({
  search,
  setSearch,
  onToggleSidebar,
  onHome,
  onOpenUpload,
}) {
  return (
    <header className="navbar">
      {/* Left */}
      <div className="nav-left">
        <button className="icon-circle" onClick={onToggleSidebar}>
          <Menu size={20} />
        </button>
        <div className="yt-logo" onClick={onHome}>
          <span className="yt-play-box">▶</span>
          <span className="yt-word">YouTube</span>
          <span className="yt-country">PK</span>
        </div>
      </div>

      {/* Center Search */}
      <div className="nav-center">
        <div className="search-wrap">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-btn" onClick={() => setSearch("")}>
              <X size={18} />
            </button>
          )}
          <button className="search-btn">
            <Search size={19} />
          </button>
        </div>
        <button className="icon-circle mic-btn" title="Search with your voice">
          <Mic size={19} />
        </button>
      </div>

      {/* Right */}
      <div className="nav-right">
        <button className="create-pill" onClick={onOpenUpload}>
          <Plus size={18} />
          <span>Create</span>
        </button>
        <button className="icon-circle">
          <Bell size={20} />
          <span className="bell-badge">99+</span>
        </button>
        <div className="user-avatar">N</div>
      </div>
    </header>
  );
}
