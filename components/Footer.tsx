import Link from "next/link";
import { X, Link2, AtSign } from "lucide-react";

const pages = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-bg mt-0">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="font-display font-bold text-xl mb-3">
              Madison Bay Media
            </p>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Building digital experiences that move markets. Boston-based, globally minded.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Pages</p>
            <ul className="space-y-2">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-sm text-gray-300 hover:text-accent transition-colors">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Connect</p>
            <div className="flex gap-4 mb-6">
              <a href="#" aria-label="X / Twitter" className="text-gray-400 hover:text-accent transition-colors">
                <X size={18} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-accent transition-colors">
                <Link2 size={18} />
              </a>
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-accent transition-colors">
                <AtSign size={18} />
              </a>
            </div>
            <p className="text-sm text-gray-400">madisonbaymedia@gmail.com</p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">© 2024 Madison Bay Media. All rights reserved.</p>
          <p className="text-xs text-gray-600">Strategy first. Design second. Results always.</p>
        </div>
      </div>
    </footer>
  );
}
