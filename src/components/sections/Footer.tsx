import Divider from "@/components/ui/Divider";

const FOOTER_LINKS = {
  Destinations: ["Palawan", "Batanes", "Siargao", "Bohol", "Cebu"],
  Platform: ["About", "Journal", "Partners", "Careers"],
  Support: ["Contact", "FAQ", "Terms", "Privacy"],
};

export default function Footer() {
  return (
    <footer className="border-t-[0.5px] border-[var(--border)]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* T'nalak accent */}
        <Divider variant="tnalak" className="mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <span className="heading-display text-2xl text-[var(--text)]">
              PH Booking
            </span>
            <p className="label-mono-sm text-[var(--text-muted)] max-w-xs">
              A premium digital archive for Philippine travel. 7,641 islands,
              one platform.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <span className="label-mono text-[var(--text)]">{category}</span>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="label-mono-sm text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--text)]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t-[0.5px] border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="label-mono-sm text-[var(--text-muted)]">
            © 2026 PH Booking. All rights reserved.
          </span>
          <div className="flex gap-6">
            <span className="label-mono-sm text-[var(--text-muted)]">
              11.12° N, 119.33° E
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
