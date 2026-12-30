import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Logo } from "./Logo";
import { navLinks } from "./navLinks";

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  return (
    <header className="header" onKeyDown={(event) => event.key === "Escape" && close()}>
      <Logo />
      <nav id="main-nav" className={open ? "nav nav-open" : "nav"} aria-label="Main">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            to={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            onClick={close}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" to="/contact" onClick={close}>
        Contact us
      </Link>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="main-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
