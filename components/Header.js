const navItems = [
  { id: 'work', label: 'Projects' },
  { id: 'interests', label: 'Interests' },
  { id: 'research', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Awards' },
  { id: 'contact', label: 'Contact' }
];

// Sticky glass research bar with active section tracking and theme toggle.
function Header() {
  const [isDarkMode, setIsDarkMode] = React.useState(() =>
    document.documentElement.classList.contains('dark')
  );
  const [currentId, setCurrentId] = React.useState(null);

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
      { rootMargin: '-20% 0px -75% 0px' }
    );
    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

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
    <header className="site-header" data-name="header" data-file="components/Header.js">
      <div className="header-inner">
        <a href="#home" className="brand-mark">
          <span className="brand-badge">YC</span>
          <span>CAIR · SRHU</span>
        </a>

        <nav className="header-nav" aria-label="Main">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={currentId === item.id ? 'true' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a href="resume.html" className="header-resume-btn">
            <Icon name="file" />
            <span>Résumé</span>
          </a>
          <button
            type="button"
            className="theme-button"
            onClick={toggleTheme}
            aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <Icon name={isDarkMode ? 'sun' : 'moon'} />
          </button>
        </div>
      </div>
    </header>
  );
}
