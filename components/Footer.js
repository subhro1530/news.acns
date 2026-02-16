import Link from "next/link";
import AdBanner from "./AdBanner";

const footerLinks = {
  Categories: [
    { label: "Technology", href: "/?cat=technology" },
    { label: "Cybersecurity", href: "/?cat=cybersecurity" },
    { label: "AI", href: "/?cat=artificial+intelligence" },
    { label: "Business", href: "/?cat=business" },
    { label: "World", href: "/?cat=world" },
    { label: "Science", href: "/?cat=science" },
  ],
  Company: [
    { label: "ACNS", href: "https://acns.me", external: true },
    { label: "Contact", href: "mailto:contact@acns.me", external: true },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/4 mt-16">
      {/* Gradient glow at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* Footer ad */}
        <div className="py-8">
          <AdBanner
            slot="footer-banner"
            format="auto"
            className="ad-container-leaderboard"
          />
        </div>

        <div className="section-divider" />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 py-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="relative">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 flex items-center justify-center font-black text-[10px] text-white shadow-lg shadow-violet-500/15 group-hover:shadow-violet-500/30 transition-shadow">
                  A
                </div>
              </div>
              <span className="text-sm font-extrabold text-white">
                ACNS News
              </span>
            </Link>
            <p className="text-[12px] text-zinc-500 leading-relaxed max-w-[220px] mb-4">
              AI-powered news intelligence platform. Real-time cybersecurity,
              technology & world news coverage.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-white/5 border border-white/8 flex items-center justify-center hover:bg-violet-500/10 hover:border-violet-500/20 transition-all cursor-pointer">
                <svg
                  width="10"
                  height="10"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="text-zinc-500 hover:text-violet-400 transition-colors"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </div>
              <div className="w-5 h-5 rounded-md bg-white/5 border border-white/8 flex items-center justify-center hover:bg-violet-500/10 hover:border-violet-500/20 transition-all cursor-pointer">
                <svg
                  width="10"
                  height="10"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="text-zinc-500 hover:text-violet-400 transition-colors"
                >
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {items.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12px] text-zinc-500 hover:text-violet-300 transition-colors flex items-center gap-1.5 group"
                      >
                        <span className="w-1 h-1 rounded-full bg-zinc-700 group-hover:bg-violet-400 transition-colors" />
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[12px] text-zinc-500 hover:text-violet-300 transition-colors flex items-center gap-1.5 group"
                      >
                        <span className="w-1 h-1 rounded-full bg-zinc-700 group-hover:bg-violet-400 transition-colors" />
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-5 border-t border-white/4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-zinc-600">
            &copy; {new Date().getFullYear()} ACNS News. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-[11px] text-zinc-600 flex items-center gap-1.5">
              <svg
                width="12"
                height="12"
                fill="none"
                stroke="rgba(139,92,246,0.4)"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Powered by AI
            </p>
            <span className="text-zinc-800">·</span>
            <p className="text-[11px] text-zinc-600">Built with Next.js</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
