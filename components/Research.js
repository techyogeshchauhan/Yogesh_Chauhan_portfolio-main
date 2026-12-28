const publications = [
  {
    title: 'The Science of Mantra Chanting: A Neuro-Cognitive and Acoustic Analysis',
    venue: 'International Journal of Innovative Research in Technology (IJIRT), Vol. 12, 2026',
    url: 'https://ijirt.org/publishedpaper/IJIRT204584_PAPER.pdf'
  },
  {
    title: 'Vedantic Perspectives on Human-Technology Interaction: Towards a Spiritual Framework for Digital Life',
    venue: 'To be published in Dev Sanskriti Interdisciplinary International Journal (DSIIJ), 2026'
  },
  {
    title: 'MindCare AI: A Multimodal Depression Detection System using Ensemble Learning on Audio-Visual and Textual Cues',
    venue: 'Manuscript in preparation for an IEEE or Scopus indexed journal'
  }
];

const subjects = [
  'Artificial intelligence and machine learning',
  'Data science',
  'Python programming',
  'Database management systems',
  'Computer vision',
  'Natural language processing'
];

function Research() {
  return (
    <section id="research" data-name="research" data-file="components/Research.js">
      <h2>Publications and manuscripts</h2>
      <ul className="entries">
        {publications.map((paper) => (
          <li key={paper.title}>
            <h3>{paper.title}</h3>
            <p className="soft"><em>{paper.venue}</em></p>
            {paper.url && (
              <p className="action">
                <ExternalLink href={paper.url}>
                  Read the paper (PDF)
                  <Icon name="external" />
                </ExternalLink>
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Teaching() {
  return (
    <section id="teaching" data-name="teaching" data-file="components/Research.js">
      <h2>Teaching</h2>
      <p>
        At Haridwar University, I taught undergraduate courses, ran programming labs and
        mentored B.Tech. capstone teams. At DSVV, I led practical AI sessions for MCA and
        B.Tech. students. My teaching covered the following subjects.
      </p>
      <ul className="bullets">
        {subjects.map((subject) => <li key={subject}>{subject}</li>)}
      </ul>
    </section>
  );
}
