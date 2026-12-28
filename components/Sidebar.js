// index.html shows a static copy of this column while React loads.
// Change the links in both places.
const profileLinks = [
  { icon: 'linkedin', href: 'https://www.linkedin.com/in/yogesh-chauhan-40650523b/', label: 'LinkedIn' },
  { icon: 'github', href: 'https://github.com/techyogeshchauhan', label: 'GitHub' },
  { icon: 'x', href: 'https://x.com/yogesh_chau_mca', label: 'X' }
];

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Profile" data-name="sidebar" data-file="components/Sidebar.js">
      <div className="profile-card">
        <div className="profile-status">
          <span className="status-dot" aria-hidden="true"></span>
          <span>CAIR · SRHU Research Lab</span>
        </div>

        <img
          className="sidebar-photo"
          src="trickle/assets/portrait.webp"
          width="900"
          height="1112"
          alt="Portrait of Yogesh Chauhan"
        />

        <div className="profile-identity">
          <p className="profile-name">Yogesh Chauhan</p>
          <p className="profile-role">Associate AI Engineer · PhD Aspirant</p>
        </div>

        <ul className="profile-links">
          <li className="profile-place">
            <Icon name="place" />
            <span>Haridwar, Uttarakhand, India</span>
          </li>
          {profileLinks.map((link) => (
            <li key={link.label}>
              <ExternalLink href={link.href}>
                <Icon name={link.icon} />
                <span>{link.label}</span>
              </ExternalLink>
            </li>
          ))}
          <li>
            <a href="resume.html">
              <Icon name="file" />
              <span>Web CV</span>
            </a>
          </li>
        </ul>

        <div className="profile-cta-group">
          <a href="#contact" className="btn-primary">
            <Icon name="mail" />
            <span>Research &amp; Collaboration</span>
          </a>
          <a
            href="trickle/assets/Yogesh_Chauhan_Resume.pdf"
            download="Yogesh_Chauhan_Resume.pdf"
            className="btn-secondary"
          >
            <Icon name="download" />
            <span>Résumé (PDF)</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
