const skillGroups = [
  { name: 'AI, ML and GenAI', skills: 'NLP, LLMs (including local models), RAG pipelines, generative AI, prompt engineering, supervised learning, reinforcement learning' },
  { name: 'Computer vision', skills: 'YOLOv8, OpenCV, object detection, lip reading, scene understanding, image processing' },
  { name: 'Languages and web', skills: 'Python, PHP, JavaScript, C++, Java, Flask, Django, FastAPI, React' },
  { name: 'Data and ML libraries', skills: 'PyTorch, TensorFlow, LangChain, Hugging Face, scikit-learn, Pandas, NumPy, SciPy, MySQL, MongoDB, FAISS, Qdrant' },
  { name: 'Cloud and tools', skills: 'AWS (data engineering), Azure AI Studio, Docker, Git, Linux, Tableau, Matplotlib, Power BI, LaTeX, Google Classroom' },
  { name: 'Spoken languages', skills: 'Hindi (native), English (professional)' }
];

function Skills() {
  return (
    <section id="skills" className="section" data-name="skills" data-file="components/Skills.js">
      <div className="wrap">
        <div className="section-head">
          <h2>Skills</h2>
        </div>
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
