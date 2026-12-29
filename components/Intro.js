const bentoHighlights = [
  {
    label: 'Web Platforms · CAIR, SRHU',
    metric: 'AstroWala',
    accent: true,
    desc: 'AstroWala.com and AstroWala.world for products, courses and consultations.',
    href: '#srhu'
  },
  {
    label: 'Computer Vision Fieldwork',
    metric: '97% reported accuracy',
    desc: 'YOLOv8 terminal seal detector validated on field electricity meter photos.',
    href: '#ai'
  },
  {
    label: 'AI Impact Summit 2026',
    metric: '1st Place',
    desc: 'Led a 4-person team building AlumniSync at the DSVV pre-summit hackathon.',
    href: '#credentials'
  },
  {
    label: 'Academic Record',
    metric: '8.85 CGPA',
    desc: 'MCA in Data Science (DSVV), peer-reviewed research and B.Tech./MCA teaching.',
    href: '#education'
  }
];

const interests = [
  {
    title: 'Speech and assistive technology',
    text: 'How can an offline recogniser tell when a speaker has finished without cutting off quiet consonants in Hindi, Hinglish or English?'
  },
  {
    title: 'Interpretable medical imaging',
    text: 'How image quality affects retinal grading, and how heatmaps can help reviewers inspect the regions that influenced a prediction.'
  },
  {
    title: 'Trustworthy AI and LLM reasoning',
    text: 'Keeping a language model’s answers tied to evidence. My multimodal RAG chatbot answers from the documents and images it retrieves.'
  },
  {
    title: 'Multimodal AI',
    text: 'Reading sound, video and text together, as in MindCare AI for depression detection, or speech from lip movement alone.'
  },
  {
    title: 'Computer vision in the field',
    text: 'How changes in lighting and camera angle affect the detection of electricity meter seals in field photos.'
  },
  {
    title: 'AI-driven education',
    text: 'How students use generated quizzes and summaries alongside coding labs and supervised projects.'
  }
];

// index.html shows a static copy of this intro while React loads.
// Change the text in both places.
function Intro() {
  return (
    <section id="home" className="intro" aria-labelledby="name" data-name="intro" data-file="components/Intro.js">
      <div className="hero-card">
        <div className="hero-inner">
          <div className="eyebrow">Applied AI · Speech · Computer Vision · Retrieval</div>
          <h1 id="name">Yogesh Chauhan</h1>
          <div className="hero-email">
            <Icon name="mail" />
            <a href="mailto:yogesh.chauhan.ai@gmail.com">yogesh.chauhan.ai@gmail.com</a>
          </div>
          <p>
            I’m an <strong>Associate AI Engineer</strong> at the Centre for Artificial Intelligence
            Research (CAIR), Swami Rama Himalayan University (SRHU). I work on speech recognition,
            computer vision and software for clinicians, researchers and educators.
          </p>
          <p>
            At SRHU, I work on three healthcare tools. Vaani AI is an offline Android speaking aid
            for people who use an electrolarynx. RetinaAI is a research prototype that checks retinal
            image quality, grades images into five classes and shows which areas the model looked at.
            STW Neo helps digitise six neonatal workflows, with offline search that highlights the
            matching passage in the source PDF. My <a href="#ai">earlier work</a> includes a meter
            seal detector with <strong>97% reported accuracy</strong> on field photos, and AlumniSync,
            which won <strong>first place</strong> at a university hackathon.
          </p>
          <p>
            I taught computer science at Haridwar University and earned my MCA in Data Science
            at Dev Sanskriti Vishwavidyalaya. I’m preparing for a PhD in AI and
            welcome <a href="#contact">research collaborations</a>.
          </p>
        </div>
      </div>

      <div className="bento-grid" aria-label="Research and engineering highlights">
        {bentoHighlights.map((item) => (
          <a key={item.label} href={item.href} className="bento-card">
            <span className="bento-label">{item.label}</span>
            <span className={item.accent ? 'bento-metric bento-metric--accent' : 'bento-metric'}>
              {item.metric}
            </span>
            <span className="bento-desc">{item.desc}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Interests() {
  return (
    <section id="interests" aria-labelledby="interests-title" data-name="interests" data-file="components/Intro.js">
      <SectionHead
        id="interests-title"
        index="05"
        title="Research interests"
        subtitle="Core directions guiding current prototypes and PhD preparation"
      />
      <div className="interests-grid">
        {interests.map((interest, idx) => (
          <article key={interest.title} className="interest-card">
            <div className="interest-top">
              <span className="interest-num">{String(idx + 1).padStart(2, '0')}</span>
              <h3>{interest.title}</h3>
            </div>
            <p>{interest.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
