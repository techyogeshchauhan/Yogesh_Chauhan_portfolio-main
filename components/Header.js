const navItems = [
  { id: 'srhu', label: 'SRHU' },
  { id: 'work', label: 'Projects' },
  { id: 'research', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Awards' },
  { id: 'contact', label: 'Contact' }
];

// Section links and the theme switch. A column beside the text on wide screens, a
// row above it on smaller ones.
function Header() {
  const [isDarkMode, setIsDarkMode] = React.useState(() =>
    document.documentElement.classList.contains('dark')
  );
  const [currentId, setCurrentId] = React.useState(null);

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
      { rootMargin: '-20% 0px -79% 0px' }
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
      <nav aria-label="Main">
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
      <button
        type="button"
        className="theme-button"
        onClick={toggleTheme}
        aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        <Icon name={isDarkMode ? 'sun' : 'moon'} />
      </button>
    </header>
  );
}
