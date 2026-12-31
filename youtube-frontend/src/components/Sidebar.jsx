import {
  Home,
  Zap,
  History,
  ListVideo,
  Clock,
  Download,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { SUBSCRIPTIONS } from "../data/videos";

export default function Sidebar({
  sidebarOpen,
  menu,
  setMenu,
  onResetVideo,
}) {
  const mainItems = [
    { label: "Home", icon: <Home size={20} /> },
    { label: "Shorts", icon: <Zap size={20} /> },
  ];

  const youItems = [
    { label: "History", icon: <History size={20} /> },
    { label: "Playlists", icon: <ListVideo size={20} /> },
    { label: "Watch later", icon: <Clock size={20} /> },
    { label: "Downloads", icon: <Download size={20} /> },
  ];

  return (
    <aside className={`sidebar ${sidebarOpen ? "" : "mini"}`}>
      {mainItems.map((item) => (
        <button
          key={item.label}
          className={`side-btn ${menu === item.label ? "active" : ""}`}
          onClick={() => {
            setMenu(item.label);
            onResetVideo();
          }}
        >
          {item.icon}
          {sidebarOpen && <span>{item.label}</span>}
        </button>
      ))}

      {sidebarOpen && (
        <>
          <hr className="side-divider" />
          <div className="side-heading">
            <span>You</span>
            <ChevronRight size={16} />
          </div>

          {youItems.map((item) => (
            <button
              key={item.label}
              className={`side-btn ${menu === item.label ? "active" : ""}`}
              onClick={() => {
                setMenu(item.label);
                onResetVideo();
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}

          <hr className="side-divider" />
          <div className="side-heading">
            <span>Subscriptions</span>
            <ChevronDown size={16} />
          </div>

          {SUBSCRIPTIONS.map((sub) => (
            <button
              key={sub.name}
              className="side-btn"
              onClick={() => {
                setMenu(sub.name);
                onResetVideo();
              }}
            >
              <span className="sub-dot" style={{ background: sub.color }}>
                {sub.name[0]}
              </span>
              <span style={{ fontSize: 13 }}>{sub.name}</span>
              {sub.live && <span className="live-icon">((•))</span>}
            </button>
          ))}
        </>
      )}
    </aside>
  );
}
