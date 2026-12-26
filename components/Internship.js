// Newest first. `start` and `end` are year-month; leave `end` out for a current
// role. `kind` sets the bar colour: work, teaching (and research) or study.
const timelineItems = [
  {
    title: 'Lecturer, Computer Science and Engineering',
    place: 'Haridwar University, Roorkee',
    period: 'July 2026 to present',
    start: '2026-07',
    kind: 'teaching',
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
    start: '2026-02',
    end: '2026-07',
    kind: 'work',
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
    start: '2025-06',
    end: '2025-08',
    kind: 'work',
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
    start: '2025-04',
    end: '2025-05',
    kind: 'work',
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
    start: '2024-11',
    end: '2024-12',
    kind: 'teaching',
    summary: 'Carried out AI research and taught practical AI sessions for MCA and B.Tech. students.',
    points: [
      'Developed the multimodal RAG chat system and the CNN-based lip reading model.'
    ]
  },
  {
    title: 'Master of Computer Application, Data Science',
    place: 'Dev Sanskriti Vishwavidyalaya, Haridwar',
    period: 'July 2024 to June 2026',
    start: '2024-07',
    end: '2026-06',
    kind: 'study',
    summary: 'CGPA 8.85 out of 10.'
  },
  {
    title: 'Data Science Intern',
    place: 'Cognifyz Technologies',
    period: 'January to February 2024',
    start: '2024-01',
    end: '2024-02',
    kind: 'work',
    summary: 'Data cleaning, analysis and model-oriented project tasks, with research and documentation.'
  },
  {
    title: 'Bachelor of Science, Information Technology',
    place: 'Dev Sanskriti Vishwavidyalaya, Haridwar',
    period: 'July 2020 to June 2023',
    start: '2020-07',
    end: '2023-06',
    kind: 'study',
    summary: 'CGPA 7.26 out of 10.'
  }
];

// '2025-06' becomes 2025.417, the start of June as a decimal year.
function toDecimalYear(yearMonth) {
  const [year, month] = yearMonth.split('-').map(Number);
  return year + (month - 1) / 12;
}

function Internship() {
  const today = new Date();
  const now = today.getFullYear() + today.getMonth() / 12 + 1 / 12;
  const firstYear = Math.floor(Math.min(...timelineItems.map((item) => toDecimalYear(item.start))));
  const yearCount = Math.ceil(now) - firstYear;
  const years = Array.from({ length: yearCount }, (_, index) => firstYear + index);

  const barStyle = (item) => {
    const start = toDecimalYear(item.start);
    const end = item.end ? toDecimalYear(item.end) + 1 / 12 : now;
    return {
      '--start': ((start - firstYear) / yearCount) * 100,
      '--length': ((end - start) / yearCount) * 100
    };
  };

  return (
    <section id="experience" className="section" data-name="internship" data-file="components/Internship.js">
      <div className="wrap">
        <div className="section-head">
          <h2>Experience and education</h2>
          <ul className="timeline-key" aria-hidden="true">
            <li><span className="timeline-bar is-teaching"></span>Teaching and research</li>
            <li><span className="timeline-bar"></span>Industry</li>
            <li><span className="timeline-bar is-study"></span>Study</li>
          </ul>
        </div>

        <div className="timeline" style={{ '--years': yearCount }}>
          <div className="timeline-axis" aria-hidden="true">
            <div className="timeline-years">
              {years.map((year) => <span key={year}>{year}</span>)}
            </div>
          </div>
          <ol>
            {timelineItems.map((item) => (
              <li key={item.start} className="timeline-item">
                <Reveal className="timeline-track" aria-hidden="true">
                  <span className={`timeline-bar is-${item.kind}`} style={barStyle(item)}></span>
                </Reveal>
                <div className="timeline-text">
                  <h3>{item.title}</h3>
                  <p className="timeline-place">{item.place}, {item.period}</p>
                  <p>{item.summary}</p>
                  {item.points && (
                    <ul>
                      {item.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="project-links timeline-more"><a href="resume.html">Read the full résumé</a></p>
      </div>
    </section>
  );
}
