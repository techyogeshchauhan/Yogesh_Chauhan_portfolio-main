// Keep the contribution and the implementation separate for collaborative projects.
const srhuProjects = [
  {
    tag: 'Web Platform',
    title: 'AstroWala.com · Services and product website',
    image: { src: 'trickle/assets/astrowala.jpg', alt: 'AstroWala homepage with service information and consultation booking' },
    caption: 'AstroWala public website',
    role: 'I contributed to the public website and product landing pages. Visitors can compare services, browse products and courses, or request a consultation.',
    system: 'The site connects Hindi product pages and ordering options with an English service catalogue. Sign-in and registration take visitors to AstroWala.world.',
    link: { href: 'https://astrowala.com/', label: 'Visit AstroWala.com' }
  },
  {
    tag: 'Web Platform',
    title: 'AstroWala.world · Courses, webinars and consultations',
    role: 'I worked on the companion platform where learners can explore recorded courses, find a live webinar and access their accounts.',
    system: 'The platform groups learning options and individual services in one catalogue. Visitors can browse a course, choose a consultation call or request a personalised report.',
    link: { href: 'https://astrowala.world/', label: 'Visit AstroWala.world' }
  }
];

function SrhuProjects() {
  return (
    <section id="srhu" aria-labelledby="srhu-title" data-name="srhu-projects" data-file="components/SrhuProjects.js">
      <SectionHead
        id="srhu-title"
        index="01"
        title="AstroWala platforms"
        subtitle="Web projects at CAIR, Swami Rama Himalayan University"
      />
      <div className="card-stack">
        {srhuProjects.map((project) => (
          <Project key={project.title} project={project} open />
        ))}
      </div>
    </section>
  );
}
