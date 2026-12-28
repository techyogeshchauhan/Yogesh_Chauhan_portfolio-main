const publications = [
  {
    status: 'Published · 2026',
    title: 'The Science of Mantra Chanting: A Neuro-Cognitive and Acoustic Analysis',
    venue: 'International Journal of Innovative Research in Technology (IJIRT), Vol. 12, 2026',
    url: 'https://ijirt.org/publishedpaper/IJIRT204584_PAPER.pdf'
  },
  {
    status: 'Accepted · 2026',
    title: 'Vedantic Perspectives on Human-Technology Interaction: Towards a Spiritual Framework for Digital Life',
    venue: 'To be published in Dev Sanskriti Interdisciplinary International Journal (DSIIJ), 2026'
  },
  {
    status: 'Manuscript in Preparation',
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
    <section id="research" aria-labelledby="research-title" data-name="research" data-file="components/Research.js">
      <SectionHead
        id="research-title"
        index="06"
        title="Publications and manuscripts"
        subtitle="Peer-reviewed papers and ongoing manuscripts"
      />
      <ul className="pub-list">
        {publications.map((paper) => (
          <li key={paper.title} className="pub-card">
            <span className="tag tag--accent">{paper.status}</span>
            <h3>{paper.title}</h3>
            <p className="pub-venue"><em>{paper.venue}</em></p>
            {paper.url && (
              <ExternalLink href={paper.url} className="action-link">
                <span>Read the paper (PDF)</span>
                <Icon name="external" />
              </ExternalLink>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Teaching() {
  return (
    <section id="teaching" aria-labelledby="teaching-title" data-name="teaching" data-file="components/Research.js">
      <SectionHead
        id="teaching-title"
        index="09"
        title="Teaching"
        subtitle="Undergraduate lectures, coding labs and capstone supervision"
      />
      <div className="teaching-card">
        <p>
          At Haridwar University, I taught undergraduate courses, ran programming labs and
          mentored B.Tech. capstone teams. At DSVV, I led practical AI sessions for MCA and
          B.Tech. students. My teaching covered the following subjects.
        </p>
        <ul className="chip-list" aria-label="Subjects taught">
          {subjects.map((subject) => (
            <li key={subject} className="chip">{subject}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
