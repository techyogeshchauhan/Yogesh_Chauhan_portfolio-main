const profileLinks = [
  { href: 'https://www.linkedin.com/in/yogesh-chauhan-40650523b/', label: 'LinkedIn' },
  { href: 'https://github.com/techyogeshchauhan', label: 'GitHub' },
  { href: 'https://x.com/yogesh_chau_mca', label: 'X' }
];

function Footer() {
  return (
    <footer className="site-footer on-backdrop" data-name="footer" data-file="components/Footer.js">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} Yogesh Chauhan. Some pictures here are AI-generated scenes,
          not photos of the projects.
        </p>
        <ul>
          {profileLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li><a href="#home">Back to top</a></li>
        </ul>
      </div>
    </footer>
  );
}
