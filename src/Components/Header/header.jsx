import { NavLink, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import {
  Menu,
  Search,
  Plus,
  Bell,
  Sun,
  LogIn,
  LogOut,
  Pencil,
  Video,
  Sparkles,
  Tv,
  Settings,
  Play,
} from "lucide-react";
import Input from "../Input/input.jsx";
import Button from "../Button/button.jsx";
import { useUserStore } from "../store/userInfoStore";

export default function Header({ onMenuClick = () => {} }) {
  const [isCreateMenuOpen, setIsCreateMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const createMenuRef = useRef(null);
  const profileMenuRef = useRef(null);
  const navigate = useNavigate();
  const userData = useUserStore((state) => state.userData);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        createMenuRef.current &&
        !createMenuRef.current.contains(event.target)
      ) {
        setIsCreateMenuOpen(false);
      }
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCreateToggle = () => {
    setIsCreateMenuOpen(!isCreateMenuOpen);
  };

  const handleCreateClose = () => {
    setIsCreateMenuOpen(false);
    navigate("/setVideoDetails");
  };

  const handleProfileToggle = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  const handleLogout = () => {
    setIsProfileMenuOpen(false);
    navigate("/logout");
  };

  const handleChannel = () => {
    setIsProfileMenuOpen(false);
    navigate("/channel");
  };

  const handleSettings = () => {
    setIsProfileMenuOpen(false);
    navigate("/settings");
  };

  const createItems = [
    { label: "Create Post", icon: Pencil },
    { label: "Upload Video", icon: Video },
    { label: "Create Story", icon: Sparkles },
    { label: "Create Channel", icon: Tv },
  ];

  const iconBtn =
    "relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-zinc-600 transition hover:bg-zinc-100 hover:text-indigo-600 active:scale-95";
  const menuItem =
    "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100";
  const initial = userData?.fullName?.charAt(0)?.toUpperCase() || "U";

  // (plain function, not a component, so the input never loses focus)
  const renderSearch = () => (
    <div className="group relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition group-focus-within:text-indigo-500"
      />
      <Input
        className="h-11 w-full rounded-full border border-transparent bg-zinc-100/80 pl-11 pr-28 text-sm text-zinc-800 outline-none transition placeholder:text-zinc-400 hover:bg-zinc-100 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100"
        placeholder="Search anything..."
      />
      <Button
        className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 cursor-pointer rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110 active:scale-95"
        label="Search"
      />
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto px-3 sm:px-5 lg:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Left: hamburger + logo */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              onClick={onMenuClick}
              aria-label="Toggle menu"
              className={iconBtn}
            >
              <Menu size={22} />
            </button>

            <NavLink to="/" className="group flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 transition group-hover:scale-105">
                <Play size={16} className="fill-white" />
              </span>
              <span className="hidden bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-xl font-extrabold tracking-tight text-transparent sm:block">
                Logo
              </span>
            </NavLink>
          </div>

          {/* Middle: search (md+) */}
          <div className="hidden max-w-2xl flex-1 md:flex lg:mx-6">
            {renderSearch()}
          </div>

          {/* Right */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Mobile search toggle */}
            <button
              onClick={() => setIsMobileSearchOpen((v) => !v)}
              aria-label="Search"
              className={`${iconBtn} md:hidden`}
            >
              <Search size={20} />
            </button>

            {/* Create */}
            <div className="relative" ref={createMenuRef}>
              <button
                onClick={handleCreateToggle}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:shadow-lg hover:brightness-110 active:scale-95 sm:inline-flex"
                aria-expanded={isCreateMenuOpen}
                aria-haspopup="true"
              >
                <Plus size={16} strokeWidth={2.5} />
                Create
              </button>

              <button
                onClick={handleCreateToggle}
                className={`${iconBtn} sm:hidden`}
                aria-expanded={isCreateMenuOpen}
                aria-haspopup="true"
              >
                <Plus size={22} />
              </button>

              {isCreateMenuOpen && (
                <div className="animate-pop absolute right-0 z-50 mt-3 w-60 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-1.5 shadow-2xl shadow-zinc-900/10">
                  {createItems.map(({ label, icon: Icon }, i) => (
                    <div key={label}>
                      {i === createItems.length - 1 && (
                        <div className="my-1 border-t border-zinc-100" />
                      )}
                      <button onClick={handleCreateClose} className={menuItem}>
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                          <Icon size={16} />
                        </span>
                        {label}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sign in */}
            <NavLink
              to="/login"
              className="hidden items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 sm:inline-flex"
            >
              <LogIn size={16} />
              Sign in
            </NavLink>
            <NavLink to="/login" className={`${iconBtn} sm:hidden`}>
              <LogIn size={20} />
            </NavLink>

            {/* Notification */}
            <button className={iconBtn} aria-label="Notifications">
              <Bell size={20} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 animate-pulse rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            {/* Theme / toggle */}
            <button className={`${iconBtn} hidden sm:flex`} aria-label="Theme">
              <Sun size={20} />
            </button>

            {/* Avatar */}
            <div className="relative" ref={profileMenuRef}>
              <button
                onClick={handleProfileToggle}
                className="h-10 w-10 cursor-pointer rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-fuchsia-500 p-[2px] transition hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95"
                aria-expanded={isProfileMenuOpen}
                aria-haspopup="true"
              >
                <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
                  {userData?.avatar ? (
                    <img
                      className="h-full w-full object-cover"
                      src={userData.avatar}
                      alt="avatar"
                    />
                  ) : (
                    <span className="text-sm font-bold text-indigo-600">
                      {initial}
                    </span>
                  )}
                </span>
              </button>

              {isProfileMenuOpen && (
                <div className="animate-pop absolute right-0 z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-1.5 shadow-2xl shadow-zinc-900/10">
                  <div className="mb-1 flex items-center gap-3 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 p-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-white">
                      {userData?.avatar ? (
                        <img
                          src={userData.avatar}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="font-bold text-indigo-600">
                          {initial}
                        </span>
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-zinc-900">
                        {userData ? userData.fullName : "John Doe"}
                      </p>
                      <p className="truncate text-xs text-zinc-500">
                        {userData ? userData.email : "john.doe@example.com"}
                      </p>
                    </div>
                  </div>

                  <button onClick={handleChannel} className={menuItem}>
                    <Tv size={16} className="text-zinc-400" />
                    Your channel
                  </button>
                  <button onClick={handleSettings} className={menuItem}>
                    <Settings size={16} className="text-zinc-400" />
                    Settings
                  </button>

                  <div className="my-1 border-t border-zinc-100" />

                  <button
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                  >
                    <LogOut size={16} className="text-rose-400" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile search row */}
        {isMobileSearchOpen && (
          <div className="animate-fade pb-3 md:hidden">{renderSearch()}</div>
        )}
      </div>
    </header>
  );
}
