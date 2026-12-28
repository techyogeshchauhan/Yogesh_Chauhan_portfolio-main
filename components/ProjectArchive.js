// Group related implementations together. Each repository name is case-sensitive.
const archiveGroups = [
  {
    id: 'vision',
    label: 'Vision & ML',
    title: 'Vision, machine learning and data analysis',
    entries: [
      ['PoultryEye AI', 'kuppi_project', 'Tracks birds across video frames with YOLOv8 to avoid counting the same bird twice. Estimates relative weight from apparent size and camera perspective.'],
      ['Apple leaf disease classification', 'disease-detection-for-apple-leaves-master', 'Compares seven classifiers on features extracted from leaf photographs, with a web interface for testing images.'],
      ['Vegetation mapping', 'ndvi-microservice', 'A Flask service calculates the Normalized Difference Vegetation Index (NDVI) from red and near-infrared satellite data.'],
      ['Face recognition', 'Resnet', 'Connects webcam capture, RetinaFace detection and ResNet50 training in a recognition prototype.'],
      ['Classroom attendance', 'UMAP', 'A web prototype for registering students, capturing images and reviewing attendance records. The repository also includes UMAP and market basket analysis notebooks.'],
      ['Restaurant analytics at Cognifyz', 'confyz', 'Examines location, price, table booking and online delivery in relation to customer ratings, from data cleaning to predictive modelling.'],
      ['Image to 3D', 'image-into-3D-model', 'A React and Flask app sends a product image to Tripo AI, tracks the generation task and lets users inspect and download a GLB model.']
    ]
  },
  {
    id: 'language',
    label: 'Language & RAG',
    title: 'Language, retrieval and learning tools',
    entries: [
      ['EduNexa', 'EduNexa-LIS', 'A learning platform with course enrolment, assignments and progress reports. AI tools summarise course materials, generate quizzes and answer questions.'],
      ['DSVV chatbot', 'flask', 'A Flask and MongoDB application for university questions, with Google sign-in and an OpenAI-powered chat interface.'],
      ['Language identification', 'language', 'A Streamlit interface uses Lingua to identify text across 26 languages and display confidence scores and recent results.'],
      ['Document retrieval', 'RAG_Task', 'Experiments with embeddings and vector search to retrieve supporting documents before a language model answers a question.'],
      ['PDF embeddings', 'judge_I', 'A small web tool that turns uploaded PDFs into embeddings for retrieval experiments.'],
      ['Video transcription', 'vedio_mp3', 'Python utilities extract audio from video and transcribe speech using Whisper.'],
      ['Hindi and English dictionary', 'web-Dictionary-app', 'A searchable bilingual dictionary with a separate interface for managing entries.'],
      ['Gurudev Books Index', 'Gurudev_book_collection', 'A searchable index of about 3,400 books with Hindi and English titles, category filters and JSON and CSV exports.']
    ]
  },
  {
    id: 'web',
    label: 'Web & Mobile',
    title: 'Web platforms and mobile apps',
    entries: [
      ['Kumbh Help', 'Kumbh', 'A mobile assistance app and a React control room for managing help centres, entrance locations and staff coordination.'],
      ['Counselling appointments', 'Booking', 'Connects counsellor availability, bookings, calendar synchronisation, payments and notifications.'],
      ['Teacher attendance and payroll', 'teacher_payrool', 'Tracks full and half days, calculates monthly pay from attendance and prepares printable salary sheets.'],
      ['Internship and IT company directory', 'IT_company_web', 'Helps students compare companies by location and field, then find their careers pages.'],
      ['Innosanskriti Labs', 'innosanskriti_pvt_ltd', 'A services website and project showcase built with React, Flask and MongoDB.'],
      ['Ved.digital', 'Ved.digital-website', 'A responsive Flask and Jinja site exploring Devanagari typography and Vedic design motifs.'],
      ['Aawas.in', 'alok', 'A property gallery with account management, image uploads and listing details.'],
      ['Calling reports', 'Callls', 'Generates a daily calling report with a live preview.'],
      ['Musical instrument catalogue', 'music_catalog', 'A web catalogue with separate browsing and administration views.'],
      ['Android music player', 'MusicPlayer', 'A Java app for local audio playback, search, favourites and playlists.']
    ]
  },
  {
    id: 'teaching',
    label: 'Teaching & Practice',
    title: 'Teaching materials and programming exercises',
    entries: [
      ['Information retrieval lecture', 'New-folder', 'Interactive teaching material on query representation, retrieval models and evaluation for computer science students.'],
      ['Building AI agents', 'Source_info', 'An organised reading list of papers, guides, courses and example repositories.'],
      ['Machine learning practicals', 'ML_project-file', 'Python and Jupyter exercises for NumPy and machine learning.'],
      ['Python and web development', 'python_task', 'A collection of 40 exercises covering Flask, JavaScript, web forms and APIs.'],
      ['Coding practice', '100_coding', 'Notebook solutions to programming and algorithm exercises.']
    ]
  }
];

function ProjectArchive() {
  const [activeGroup, setActiveGroup] = React.useState('vision');
  const [query, setQuery] = React.useState('');

  const allEntries = React.useMemo(
    () =>
      archiveGroups.flatMap((group) =>
        group.entries.map(([name, repo, description]) => ({
          groupId: group.id,
          groupLabel: group.label,
          name,
          repo,
          description
        }))
      ),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();
  const filteredEntries = allEntries.filter((entry) => {
    const matchesGroup = normalizedQuery ? true : activeGroup === 'all' || entry.groupId === activeGroup;
    if (!matchesGroup) return false;
    if (!normalizedQuery) return true;
    return (
      entry.name.toLowerCase().includes(normalizedQuery) ||
      entry.repo.toLowerCase().includes(normalizedQuery) ||
      entry.description.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section aria-labelledby="archive-title" style={{ marginTop: '3.25rem' }}>
      <SectionHead
        id="archive-title"
        index="05"
        title="More projects and teaching resources"
        subtitle={`${allEntries.length} public GitHub repositories indexed by topic`}
      />

      <div className="filter-bar">
        <div className="filter-pills" role="group" aria-label="Filter repositories by topic">
          <button
            type="button"
            className="filter-pill"
            aria-pressed={!normalizedQuery && activeGroup === 'all'}
            onClick={() => {
              setQuery('');
              setActiveGroup('all');
            }}
          >
            All ({allEntries.length})
          </button>
          {archiveGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              className="filter-pill"
              aria-pressed={!normalizedQuery && activeGroup === group.id}
              onClick={() => {
                setQuery('');
                setActiveGroup(group.id);
              }}
            >
              {group.label} ({group.entries.length})
            </button>
          ))}
        </div>

        <label className="search-box">
          <span className="visually-hidden">Search repositories</span>
          <Icon name="search" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter repositories..."
          />
        </label>
      </div>

      {filteredEntries.length > 0 ? (
        <div className="archive-grid">
          {filteredEntries.map((entry) => (
            <article key={entry.repo} className="archive-card">
              <div>
                <div className="archive-card-head">
                  <ExternalLink
                    href={'https://github.com/techyogeshchauhan/' + entry.repo}
                    className="archive-card-title"
                  >
                    {entry.name}
                  </ExternalLink>
                  <Icon name="external" />
                </div>
                <p style={{ marginTop: '0.45rem' }}>{entry.description}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.35rem' }}>
                <span className="archive-repo">/{entry.repo}</span>
                <span className="tag">{entry.groupLabel}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="pub-card">
          <p>No repositories matched “{query}”. Clear the search box or switch topic tabs.</p>
        </div>
      )}

      <ExternalLink href="https://github.com/techyogeshchauhan" className="action-link">
        <span>Browse all public repositories on GitHub</span>
        <Icon name="external" />
      </ExternalLink>
    </section>
  );
}
