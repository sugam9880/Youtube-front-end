import { NavLink } from "react-router-dom";
import {
  Home,
  PlaySquare,
  User,
  History,
  ListVideo,
  ThumbsUp,
  Clapperboard,
  Settings,
  Menu,
  Play,
} from "lucide-react";

const sections = [
  {
    title: null,
    items: [
      { name: "Home", path: "/", icon: Home },
      { name: "Subscriptions", path: "/subscriptions", icon: PlaySquare },
    ],
  },
  {
    title: "You",
    items: [
      { name: "Your Channel", path: "/channel", icon: User },
      { name: "History", path: "/history", icon: History },
      { name: "Playlists", path: "/playlists", icon: ListVideo },
      { name: "Liked Videos", path: "/liked-videos", icon: ThumbsUp },
      { name: "Your Videos", path: "/your-videos", icon: Clapperboard },
    ],
  },
  {
    title: null,
    items: [{ name: "Settings", path: "/settings", icon: Settings }],
  },
];

function Sidebar({
  collapsed = false,
  mobileOpen = false,
  overlayOnly = false,
  onClose = () => {},
}) {
  const mini = collapsed && !overlayOnly; // icon-rail (desktop only)

  const handleNav = () => {
    if (overlayOnly || window.innerWidth < 1024) onClose();
  };

  const asideClass = overlayOnly
    ? `top-0 h-full w-72 z-[60] ${mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}`
    : `top-0 h-full w-72 z-[60] ${
        mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
      } lg:translate-x-0 lg:top-16 lg:h-[calc(100vh-4rem)] lg:z-40 lg:shadow-none ${
        collapsed ? "lg:w-[76px]" : "lg:w-64"
      }`;

  return (
    <>
      {/* Backdrop */}
      {mobileOpen && (
        <div
          onClick={onClose}
          className={`animate-fade fixed inset-0 z-[55] bg-zinc-950/40 backdrop-blur-[2px] ${
            overlayOnly ? "" : "lg:hidden"
          }`}
        />
      )}

      <aside
        className={`no-scrollbar fixed left-0 overflow-y-auto overflow-x-hidden border-r border-zinc-200/70 bg-white/90 backdrop-blur-xl transition-all duration-300 ease-out ${asideClass}`}
      >
        {/* Drawer top bar (mobile / overlay mode) */}
        <div
          className={`h-16 items-center gap-2 px-3 ${
            overlayOnly ? "flex" : "flex lg:hidden"
          }`}
        >
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-zinc-600 transition hover:bg-zinc-100"
          >
            <Menu size={22} />
          </button>
          <span className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
              <Play size={16} className="fill-white" />
            </span>
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
              Logo
            </span>
          </span>
        </div>

        <nav
          className={`flex flex-col gap-1 px-3 pb-8 ${
            mini ? "lg:px-2" : ""
          } ${overlayOnly ? "" : "lg:pt-4"}`}
        >
          {sections.map((section, si) => (
            <div
              key={si}
              className={
                si > 0
                  ? "mt-2 flex flex-col gap-1 border-t border-zinc-200/70 pt-3"
                  : "flex flex-col gap-1"
              }
            >
              {section.title && (
                <p
                  className={`px-3.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400 ${
                    mini ? "lg:hidden" : ""
                  }`}
                >
                  {section.title}
                </p>
              )}

              {section.items.map(({ name, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/"}
                  title={name}
                  onClick={handleNav}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-4 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                      mini
                        ? "lg:flex-col lg:gap-1.5 lg:px-0 lg:py-3 lg:text-[10px]"
                        : ""
                    } ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-50 to-violet-50 font-semibold text-indigo-700 shadow-sm ring-1 ring-indigo-100"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={21}
                        className={`shrink-0 transition ${
                          isActive
                            ? "text-indigo-600"
                            : "text-zinc-400 group-hover:text-zinc-700"
                        }`}
                      />
                      <span className="truncate">{name}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
