const skillGroups = [
  { name: 'AI, ML and GenAI', skills: 'NLP, LLMs (including local models), RAG pipelines, generative AI, prompt engineering, supervised learning, reinforcement learning' },
  { name: 'Computer vision', skills: 'YOLOv8, OpenCV, object detection, lip reading, scene understanding, image processing' },
  { name: 'Languages and web', skills: 'Python, PHP, JavaScript, C++, Java, Flask, Django, FastAPI, React' },
  { name: 'Data and ML libraries', skills: 'PyTorch, TensorFlow, LangChain, Hugging Face, scikit-learn, Pandas, NumPy, SciPy, MySQL, MongoDB, FAISS, Qdrant' },
  { name: 'Cloud and tools', skills: 'AWS (data engineering), Azure AI Studio, Docker, Git, Linux, Tableau, Matplotlib, Power BI, LaTeX, Google Classroom' },
  { name: 'Spoken languages', skills: 'Hindi (native), English (professional)' }
];

// `id` matches a symbol in trickle/assets/tech-logos.svg (shapes from Simple Icons).
const toolLogos = [
  { id: 'python', name: 'Python' },
  { id: 'pytorch', name: 'PyTorch' },
  { id: 'tensorflow', name: 'TensorFlow' },
  { id: 'opencv', name: 'OpenCV' },
  { id: 'langchain', name: 'LangChain' },
  { id: 'huggingface', name: 'Hugging Face' },
  { id: 'fastapi', name: 'FastAPI' },
  { id: 'flask', name: 'Flask' },
  { id: 'react', name: 'React' },
  { id: 'mysql', name: 'MySQL' },
  { id: 'mongodb', name: 'MongoDB' },
  { id: 'docker', name: 'Docker' }
];

function Skills() {
  return (
    <section id="skills" className="section" data-name="skills" data-file="components/Skills.js">
      <div className="wrap">
        <div className="section-head">
          <h2>Skills</h2>
        </div>
        <Reveal as="ul" className="logos">
          {toolLogos.map((tool, index) => (
            <li key={tool.id} style={{ '--i': index }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href={`trickle/assets/tech-logos.svg#${tool.id}`} />
              </svg>
              {tool.name}
            </li>
          ))}
        </Reveal>
        <dl className="skills-list">
          {skillGroups.map((group) => (
            <div key={group.name}>
              <dt>{group.name}</dt>
              <dd>{group.skills}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
