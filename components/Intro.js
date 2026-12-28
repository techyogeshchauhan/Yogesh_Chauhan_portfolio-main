// index.html shows a static copy of this section while React loads.
// Change the text in both places.
function Intro() {
  return (
    <section id="home" className="intro" aria-labelledby="name" data-name="intro" data-file="components/Intro.js">
      <h1 id="name">Yogesh Chauhan</h1>
      <p><a href="mailto:yogesh.chauhan.ai@gmail.com">yogesh.chauhan.ai@gmail.com</a></p>
      <p>
        I’m an <strong>Associate AI Engineer</strong> at the Centre for Artificial Intelligence
        Research (CAIR), Swami Rama Himalayan University (SRHU). I work on speech recognition,
        computer vision and software for clinicians, researchers and educators.
      </p>
      <p>
        At SRHU, I’ve worked on an offline speaking aid for people who use an electrolarynx
        and a tool for comparing retinal images. My <a href="#work">earlier work</a> includes
        a meter seal detector that achieved <strong>97% accuracy</strong> and AlumniSync,
        which won <strong>first place</strong> at a university hackathon.
      </p>
      <p>
        I taught computer science at Haridwar University and earned my MCA in Data Science
        at Dev Sanskriti Vishwavidyalaya. I’m preparing for a PhD in AI and
        welcome <a href="#contact">research collaborations</a>.
      </p>
    </section>
  );
}

const interests = [
  {
    title: 'Speech and assistive technology',
    text: 'How can an offline recogniser tell when a speaker has finished without cutting off quiet consonants? I explore this with Hindi, Hinglish and English speech in Vaani AI.'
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
    text: 'Detectors that work on real photos and camera feeds, from electricity meter seals to wildfire smoke.'
  },
  {
    title: 'AI-driven education',
    text: 'How students use generated quizzes and summaries alongside coding labs and supervised projects.'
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
