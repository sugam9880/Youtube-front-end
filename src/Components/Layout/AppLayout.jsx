import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Toaster from "../Toaster/toaster";
import Header from "../Header/header";
import Sidebar from "../SideBar/sidebar";
// import Header from "../Header/Header.jsx"
// import Footer from "../Footer/footer";

export default function AppLayout() {
  const { pathname } = useLocation();
  // On the watch page the sidebar is an overlay drawer (like YouTube)
  const overlayOnly = pathname.startsWith("/videoPlaying");

  const [collapsed, setCollapsed] = useState(false); // desktop: full <-> icon rail
  const [mobileOpen, setMobileOpen] = useState(false); // drawer open/close

  // close drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // close drawer with Esc
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // lock page scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleMenu = () => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (isDesktop && !overlayOnly) setCollapsed((c) => !c);
    else setMobileOpen((o) => !o);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Header onMenuClick={toggleMenu} />
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        overlayOnly={overlayOnly}
        onClose={() => setMobileOpen(false)}
      />
      <main
        className={`min-h-[calc(100vh-4rem)] transition-[margin] duration-300 ease-out ${
          overlayOnly ? "" : collapsed ? "lg:ml-[76px]" : "lg:ml-64"
        }`}
      >
        <Outlet />
      </main>
      {/* <Footer /> */}
      <Toaster />
    </div>
  );
}
