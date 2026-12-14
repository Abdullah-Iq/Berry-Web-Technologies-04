import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/workspace", "Workspace"],
  ["/signin", "Sign In"],
];

const linkClass = ({ isActive }) =>
  `text-sm font-semibold transition hover:text-rose-600 ${isActive ? "text-rose-600" : "text-slate-700"}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2 font-black text-xl">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-600 text-white shadow-lg shadow-rose-200">B</span>
          <span>Berry</span>
        </Link>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(value => !value)}
          className="rounded-lg border border-slate-200 p-2 md:hidden"
        >
          ☰
        </button>

        <div className="hidden items-center gap-6 md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/signup" className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-rose-600">
            Get Started
          </NavLink>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-2 pt-3">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}
                className={({ isActive }) => `rounded-lg px-3 py-2 ${isActive ? "bg-rose-50 font-semibold text-rose-600" : "hover:bg-slate-100"}`}>
                {label}
              </NavLink>
            ))}
            <NavLink to="/signup" onClick={() => setOpen(false)} className="rounded-lg bg-slate-900 px-3 py-2 text-white">
              Sign Up
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
