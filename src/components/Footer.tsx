import Link from "next/link";
import { Anchor } from "lucide-react";

const footerLinks = {
  Explore: ["Destinations", "Cruise Lines", "Deals & Offers", "Gift Cards"],
  Company: ["About Us", "Careers", "Press", "Blog"],
  Support: ["Help Center", "Contact Us", "Cancellation Policy", "Accessibility"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Settings"],
};

const socialLinks = [
  { label: "Twitter / X", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2 text-white">
              <Anchor className="h-5 w-5 text-sky-400" />
              <span className="text-lg font-bold">Voyages</span>
            </Link>
            <p className="text-sm leading-relaxed">
              AI-powered cruise travel planning for unforgettable journeys around
              the world.
            </p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="text-sm text-slate-500 hover:text-sky-400 transition-colors"
                >
                  {s.label.split(" ")[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-300">
                {group}
              </h3>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors hover:text-sky-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} Voyages, Inc. All rights reserved.</p>
          <p className="text-slate-500">
            Made with ♥ and AI for the love of travel.
          </p>
        </div>
      </div>
    </footer>
  );
}
