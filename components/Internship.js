// Newest first.
const jobs = [
  {
    title: 'Lecturer, Computer Science and Engineering',
    place: 'Haridwar University, Roorkee',
    period: 'July 2026 to present',
    summary: 'Undergraduate lectures in AI, machine learning, data science, Python and DBMS.',
    points: [
      'Design course materials and lab exercises aligned with NEP 2020 and outcome-based education.',
      'Mentor B.Tech. students on capstone AI projects and research-oriented problem solving.',
      'Run sessions that combine theory, coding labs and real case studies.'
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
    summary: 'Data cleaning, analysis and model-oriented project tasks, with research and documentation.'
  }
];

const degrees = [
  {
    title: 'Master of Computer Application, Data Science',
    place: 'Dev Sanskriti Vishwavidyalaya, Haridwar',
    period: 'July 2024 to June 2026',
    grade: 'CGPA 8.85 out of 10.'
  },
  {
    title: 'Bachelor of Science, Information Technology',
    place: 'Dev Sanskriti Vishwavidyalaya, Haridwar',
    period: 'July 2020 to June 2023',
    grade: 'CGPA 7.26 out of 10.'
  }
];

function Internship() {
  return (
    <section id="experience" data-name="internship" data-file="components/Internship.js">
      <h2>Experience</h2>
      {jobs.map((job, index) => (
        <Fold
          key={job.period}
          title={job.title}
          note={<><em>{job.place}</em>, {job.period}</>}
          open={index === 0}
        >
          <p>{job.summary}</p>
          {job.points && (
            <ul className="bullets">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
        </Fold>
      ))}
      <p className="action"><a href="resume.html">Read the full résumé</a></p>
    </section>
  );
}

function Education() {
  return (
    <section id="education" data-name="education" data-file="components/Internship.js">
      <h2>Education</h2>
      <ul className="entries">
        {degrees.map((degree) => (
          <li key={degree.title}>
            <h3>{degree.title}</h3>
            <p className="soft"><em>{degree.place}</em>, {degree.period}</p>
            <p>{degree.grade}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
