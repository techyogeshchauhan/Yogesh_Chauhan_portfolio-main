// index.html shows a static copy of this section while React loads.
// Change the text in both places.
function Intro() {
  return (
    <section id="home" className="intro" aria-labelledby="name" data-name="intro" data-file="components/Intro.js">
      <h1 id="name">Yogesh Chauhan</h1>
      <p><a href="mailto:yogesh.chauhan.ai@gmail.com">yogesh.chauhan.ai@gmail.com</a></p>
      <p>
        I am a lecturer in Computer Science and Engineering at Haridwar University, Roorkee, and an AI
        developer. I build computer vision, retrieval and GenAI systems that run outside the notebook,
        and teach students to do the same.
      </p>
      <p>
        My recent work includes a YOLOv8 detector that finds electricity meter seals
        with <strong>97% accuracy</strong> and{' '}
        <ExternalLink href="https://solar-suvidha.in/p2p/frontend/login.php">Solar Suvidha</ExternalLink>,
        a live platform where people trade solar energy with each other. My paper on{' '}
        <ExternalLink href="https://ijirt.org/publishedpaper/IJIRT204584_PAPER.pdf">
          the science of mantra chanting
        </ExternalLink>{' '}
        was published in 2026, and a team I led took <strong>first place</strong> in the university
        hackathon held before the AI Impact Summit 2026.
      </p>
      <p>
        I hold a Master of Computer Application in Data Science from Dev Sanskriti Vishwavidyalaya. I am
        preparing for a PhD in AI and welcome research collaborations.
      </p>
    </section>
  );
}

const interests = [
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
    text: 'Detectors that work on real photos and camera feeds, from electricity meter seals to wildfire smoke.'
  },
  {
    title: 'AI-driven education',
    text: 'How AI can support university teaching, drawing on the courses, coding labs and capstone projects I run.'
  }
];

function Interests() {
  return (
    <section id="interests" data-name="interests" data-file="components/Intro.js">
      <h2>Research interests</h2>
      <ul className="entries">
        {interests.map((interest) => (
          <li key={interest.title}>
            <h3>{interest.title}</h3>
            <p>{interest.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
