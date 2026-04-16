import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b-[0.5px] border-[var(--border)] bg-[var(--overlay)] backdrop-blur-sm">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        {/* Logo / Brand */}
        <a href="/" className="heading-display text-xl text-[var(--text)]">
          PH Booking
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="label-mono text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--text)]"
          >
            Destinations
          </a>
          <a
            href="#"
            className="label-mono text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--text)]"
          >
            Journal
          </a>
          <a
            href="#"
            className="label-mono text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--text)]"
          >
            About
          </a>
        </nav>

        {/* Theme toggle */}
        <ThemeToggle />
      </div>
    </header>
  );
}
