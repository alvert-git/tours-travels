import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";
import { contact } from "../data/contact";
import { tours } from "../data/tours";
import { Logo } from "./Logo";
import { navLinks } from "./navLinks";

const columns = [
  { title: "Tours", links: tours.map((tour) => ({ href: `/tours/${tour.id}`, label: tour.name })) },
  { title: "Explore", links: [...navLinks, { href: "/contact", label: "Contact us" }] },
];

export function Footer() {
  return (
    <footer className="footer">
      {/* Two mountain ridges, rising from the white page into the footer */}
      <svg className="footer-ridge" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden>
        <path
          className="ridge-far"
          d="M0 96 90 70 150 84 262 34 318 62 372 44 470 92 566 60 640 82 758 18 806 46 850 32 962 84 1050 52 1118 74 1216 28 1290 66 1350 50 1440 88V151H0Z"
        />
        <path
          className="ridge-near"
          d="M0 126 118 104 196 118 330 82 412 112 520 96 634 128 742 100 836 116 946 76 1012 102 1088 90 1204 124 1310 98 1440 122V151H0Z"
        />
      </svg>
      <div className="footer-body">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>Treks, heritage walks, lakeside days and wildlife trips, all across Nepal.</p>
            <Link className="button" to="/tours">
              Find your trip
            </Link>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer: ${title}`}>
              <h2>{title}</h2>
              <ul>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2>Get in touch</h2>
            <address>
              <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
                <Phone aria-hidden /> {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`}>
                <Mail aria-hidden /> {contact.email}
              </a>
              <span>
                <MapPin aria-hidden /> {contact.address}
              </span>
            </address>
          </div>
        </div>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} GoAway</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })}>
            Back to top <ArrowUp aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
