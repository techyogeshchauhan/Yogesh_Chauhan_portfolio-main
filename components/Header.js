const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Awards' },
  { id: 'contact', label: 'Contact' }
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isDarkMode, setIsDarkMode] = React.useState(() =>
    document.documentElement.classList.contains('dark')
  );
  const [currentId, setCurrentId] = React.useState(null);
  const menuButtonRef = React.useRef(null);

  // Mark the section that crosses the upper part of the screen.
  React.useEffect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        const match = navItems.find((item) => visible.has(item.id));
        setCurrentId(match ? match.id : null);
      },
      { rootMargin: '-30% 0px -69% 0px' }
    );
    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const toggleTheme = () => {
    const next = !isDarkMode;
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('darkMode', String(next));
    } catch (error) {
      // Storage is blocked. The theme still changes for this visit.
    }
    setIsDarkMode(next);
  };

  return (
    <header className="site-header on-backdrop" data-name="header" data-file="components/Header.js">
      <div className="wrap">
        <a className="site-name" href="#home" onClick={() => setIsMenuOpen(false)}>
          Yogesh Chauhan
        </a>

        <nav
          id="site-nav"
          className={`site-nav ${isMenuOpen ? 'is-open' : ''}`}
          aria-label="Main"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={currentId === item.id ? 'true' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          <Icon name={isDarkMode ? 'sun' : 'moon'} />
        </button>
        <button
          type="button"
          ref={menuButtonRef}
          className="icon-button menu-button"
          onClick={() => setIsMenuOpen((value) => !value)}
          aria-expanded={isMenuOpen}
          aria-controls="site-nav"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
