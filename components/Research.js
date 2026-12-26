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
    <section id="research" className="section section-panel" data-name="research" data-file="components/Research.js">
      <div className="wrap">
        <div className="section-head">
          <h2>Research and teaching</h2>
        </div>
        <Picture
          className="research-picture"
          image={{
            src: 'trickle/assets/scene-lecture.webp',
            width: 1344,
            height: 896,
            alt: 'Sunlit lecture room with rows of wooden desks facing a green chalkboard, AI-generated'
          }}
        />
        <div className="research">
          <div>
            <h3>Papers</h3>
            <ul className="publications">
              {publications.map((paper) => (
                <li key={paper.title}>
                  <h4>{paper.title}</h4>
                  <p>{paper.venue}</p>
                  {paper.url && (
                    <div className="project-links">
                      <ExternalLink href={paper.url}>Read the paper (PDF)</ExternalLink>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="teaching">
            <h3>What I teach</h3>
            <p>
              I teach at university level, following outcome-based education and NEP 2020, with
              research mentoring alongside the coursework.
            </p>
            <ul>
              {subjects.map((subject) => <li key={subject}>{subject}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
