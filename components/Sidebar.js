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
      <img
        className="sidebar-photo"
        src="trickle/assets/portrait.webp"
        width="900"
        height="1112"
        alt="Portrait of Yogesh Chauhan"
      />
      <ul className="profile">
        <li className="profile-place">
          <Icon name="place" />
          Haridwar, India
        </li>
        {profileLinks.map((link) => (
          <li key={link.label}>
            <ExternalLink href={link.href}>
              <Icon name={link.icon} />
              {link.label}
            </ExternalLink>
          </li>
        ))}
        <li>
          <a href="trickle/assets/Yogesh_Chauhan_Resume.pdf" download="Yogesh_Chauhan_Resume.pdf">
            <Icon name="file" />
            Résumé (PDF)
          </a>
        </li>
      </ul>
    </aside>
  );
}
