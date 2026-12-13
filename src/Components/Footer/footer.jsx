// Footer.jsx
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Blog", href: "/blog" },
    ],
    support: [
      { label: "Help Center", href: "/help" },
      { label: "Safety", href: "/safety" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
    social: [
      { label: "YouTube", href: "https://youtube.com", icon: "▶️" },
      { label: "Twitter", href: "https://twitter.com", icon: "🐦" },
      { label: "Instagram", href: "https://instagram.com", icon: "📸" },
      { label: "GitHub", href: "https://github.com", icon: "🐙" },
    ],
  };

  const linkCls =
    "text-sm text-zinc-500 transition hover:translate-x-0.5 hover:text-indigo-600";
  const headCls =
    "mb-4 text-xs font-bold uppercase tracking-widest text-zinc-900";

  return (
    <footer className="relative mt-auto border-t border-zinc-200/70 bg-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />

      <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-lg text-white shadow-lg shadow-indigo-500/30">
                ▶
              </span>
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
                YouTube
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
              Your go-to platform for videos, entertainment, and learning.
              Discover, create, and share with the world.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className={headCls}>Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={`inline-block ${linkCls}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className={headCls}>Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={`inline-block ${linkCls}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className={headCls}>Connect</h3>
            <ul className="space-y-3">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-sm text-zinc-500 transition hover:text-indigo-600"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-base transition group-hover:bg-indigo-50">
                      {link.icon}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-200/70 bg-zinc-50/80">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center text-xs text-zinc-500 sm:text-left">
            © {currentYear} YouTube Clone. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              to="/privacy"
              className="text-xs text-zinc-500 transition hover:text-indigo-600"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-xs text-zinc-500 transition hover:text-indigo-600"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookies"
              className="text-xs text-zinc-500 transition hover:text-indigo-600"
            >
              Cookie Policy
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
            >
              Back to top <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
