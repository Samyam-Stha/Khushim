import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/about", label: "About" },
  { to: "/our-work", label: "Our Work" },
  { to: "/shop", label: "Shop" },
  { to: "/contact", label: "Contact" },
  { to: "/blog", label: "Blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    if (open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [open]);

  return (
    <header className="relative w-full">
      <div className="relative z-50 mx-auto flex max-w-[1440px] items-center justify-between bg-white px-6 py-6 sm:px-8 lg:px-[32px]">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-inter text-2xl font-bold tracking-tight text-black"
        >
          Khushimwelfare
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-inter text-[17px] font-medium transition-colors ${
                  isActive ? "text-black" : "text-black/80 hover:text-black"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <Link
            to="/login"
            className="font-inter text-[15px] font-medium text-black/80 hover:text-black"
          >
            Login
          </Link>
          <Link
            to="/donate"
            className="rounded-lg bg-black px-6 py-2.5 font-inter text-[15px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Donate
          </Link>
        </div>

        {/* Mobile hamburger toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex items-center justify-center rounded-lg p-2 text-black lg:hidden"
        >
          {open ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <>
          {/* Backdrop: blurs and dims the page behind the mobile menu */}
          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
          />

          {/* Mobile menu panel */}
          <div className="absolute z-50 w-full border-t border-black/10 bg-white lg:hidden">
            <nav className="flex flex-col gap-1 px-6 py-4 sm:px-8">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 font-inter text-[16px] font-medium transition-colors ${
                      isActive
                        ? "bg-black/5 text-black"
                        : "text-black/80 hover:bg-black/5 hover:text-black"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex flex-col gap-3 border-t border-black/10 pt-4">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="px-3 font-inter text-[16px] font-medium text-black/80 hover:text-black"
                >
                  Login
                </Link>
                <Link
                  to="/donate"
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-black px-3 py-2.5 text-center font-inter text-[16px] font-medium text-white transition-opacity hover:opacity-90"
                >
                  Donate
                </Link>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}