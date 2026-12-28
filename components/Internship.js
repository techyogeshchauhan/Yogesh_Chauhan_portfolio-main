// Newest first.
const jobs = [
  {
    title: 'Associate AI Engineer',
    place: 'Centre for Artificial Intelligence Research (CAIR), Swami Rama Himalayan University (SRHU)',
    period: '15 July 2026 to present',
    current: true,
    summary: 'I work on applied AI and software development across assistive technology, healthcare and university services.',
    points: [
      'Contribute to offline speech recognition and synthesis for Vaani AI, and image quality checks, retinal grading and model interpretation for RetinaAI.',
      'Help translate neonatal treatment workflows into interactive assessments and searchable reference material in STW Neo.',
      'Develop tools for faculty research reporting, event approvals and conference operations in Campus Capture and CONE.',
      'Contribute to Vedam’s bilingual research library, the SANYOD and AstroWala learning platforms and a district reporting portal for the Juvenile Justice Commission.'
    ],
    link: { href: '#srhu', label: 'Explore my SRHU projects' }
  },
  {
    title: 'Lecturer, Computer Science and Engineering',
    place: 'Haridwar University, Roorkee',
    period: 'July to October 2026',
    summary: 'Undergraduate lectures in AI, machine learning, data science, Python and DBMS.',
    points: [
      'Designed courses and labs aligned with NEP 2020 and outcome-based education.',
      'Mentored B.Tech. students on AI capstone projects and research questions.',
      'Combined lectures with coding labs and case studies.'
    ]
  },
  {
    title: 'Software Developer Intern',
    place: 'Assetplus Consulting, Noida (remote)',
    period: 'February to July 2026',
    summary: 'Worked on GIS mapping, power outage analytics and peer-to-peer energy trading platforms, using Python, Flask, PHP, MySQL and JavaScript.',
    points: [
      'Contributed to APC GIS Portal documentation and smart meter data analytics.',
      'Analysed the system architecture of the GESCOM P2P energy trading platform.'
    ]
  },
  {
    title: 'Data Science Intern',
    place: 'Dot Net Tricks Innovation',
    period: 'June to August 2025',
    summary: 'Built the GenAI support chatbot for the company website and connected it to live support.',
    points: [
      'Automated customer queries in real time with Azure AI, Python and FastAPI.',
      'Focused on a faster first response, FAQ automation and reliable escalation.'
    ]
  },
  {
    title: 'Data Science Intern',
    place: 'Assetplus Consulting',
    period: 'April to May 2025',
    summary: 'Built the YOLOv8 inspection system for electricity meter seals.',
    points: [
      'Reached 97% accuracy and validated the model under varied field conditions with OpenCV.',
      'Prepared detection outputs for inspection logging and operational review.'
    ]
  },
  {
    title: 'Research Intern',
    place: 'Centre for Artificial Intelligence and Research (CAIR), DSVV',
    period: 'November to December 2024',
    summary: 'Carried out AI research and taught practical AI sessions for MCA and B.Tech. students.',
    points: [
      'Developed the multimodal RAG chat system and the CNN-based lip reading model.'
    ]
  },
  {
    title: 'Data Science Intern',
    place: 'Cognifyz Technologies',
    period: 'January to February 2024',
    summary: 'Analysed restaurant ratings, location, price, table booking and online delivery. Prepared features for predictive modelling and visualised customer preferences.'
  }
];

const degrees = [
  {
    title: 'Master of Computer Application, Data Science',
    place: 'Dev Sanskriti Vishwavidyalaya, Haridwar',
    period: 'July 2024 to June 2026',
    grade: 'CGPA 8.85 out of 10'
  },
  {
    title: 'Bachelor of Science, Information Technology',
    place: 'Dev Sanskriti Vishwavidyalaya, Haridwar',
    period: 'July 2020 to June 2023',
    grade: 'CGPA 7.26 out of 10'
  }
];

function Internship() {
  return (
    <section id="experience" aria-labelledby="experience-title" data-name="internship" data-file="components/Internship.js">
      <SectionHead
        id="experience-title"
        index="07"
        title="Experience"
        subtitle="Research engineering, teaching and industry internships"
      />
      <div className="timeline">
        {jobs.map((job, index) => (
          <div
            key={job.period + job.title}
            className={job.current ? 'timeline-item timeline-item--active' : 'timeline-item'}
          >
            <Fold
              title={job.title}
              note={job.place}
              tag={job.period}
              badge={job.current ? 'Current' : undefined}
              open={index === 0}
            >
              <p>{job.summary}</p>
              {job.points && (
                <ul className="bullets">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              )}
              {job.link && (
                <a href={job.link.href} className="action-link">
                  <span>{job.link.label}</span>
                </a>
              )}
            </Fold>
          </div>
        ))}
      </div>
      <a href="resume.html" className="action-link">
        <Icon name="file" />
        <span>Read the full résumé</span>
      </a>
    </section>
  );
}

function Education() {
  return (
    <section id="education" aria-labelledby="education-title" data-name="education" data-file="components/Internship.js">
      <SectionHead
        id="education-title"
        index="08"
        title="Education"
        subtitle="Academic qualifications in Data Science and Information Technology"
      />
      <ul className="card-grid-2">
        {degrees.map((degree) => (
          <li key={degree.title} className="edu-card">
            <span className="tag">{degree.period}</span>
            <h3 style={{ marginTop: '0.5rem' }}>{degree.title}</h3>
            <p className="edu-meta"><em>{degree.place}</em></p>
            <span className="edu-grade">{degree.grade}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
