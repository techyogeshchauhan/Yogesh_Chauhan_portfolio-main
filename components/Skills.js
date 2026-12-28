const skillGroups = [
  { name: 'AI, ML and GenAI', skills: 'NLP · LLMs (including local models) · RAG pipelines · generative AI · prompt engineering · supervised learning · reinforcement learning' },
  { name: 'Speech and on-device AI', skills: 'Voice activity detection · speech recognition · speech synthesis · sherpa-onnx · IndicConformer · Parakeet' },
  { name: 'Computer vision', skills: 'YOLOv8 · OpenCV · ResNet50 · Grad-CAM · object detection and tracking · lip reading · image quality assessment' },
  { name: 'Web and mobile development', skills: 'Python · PHP · JavaScript · TypeScript · Dart · C++ · Java · Flask · Django · FastAPI · React · Node.js · Express · Flutter' },
  { name: 'Data and ML libraries', skills: 'PyTorch · TensorFlow · LangChain · Hugging Face · scikit-learn · Pandas · NumPy · SciPy · MySQL · MongoDB · FAISS · Qdrant' },
  { name: 'Cloud and tools', skills: 'AWS (data engineering) · Azure AI Studio · Firebase · Cloud Firestore · Docker · Git · Linux · Tableau · Matplotlib · Power BI · LaTeX · Google Classroom' },
  { name: 'Spoken languages', skills: 'Hindi (native) · English (professional)' }
];

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" data-name="skills" data-file="components/Skills.js">
      <SectionHead
        id="skills-title"
        index="10"
        title="Skills"
        subtitle="Technical stack across on-device AI, vision, retrieval and full-stack software"
      />
      <dl className="skills-grid">
        {skillGroups.map((group) => {
          const items = group.skills.split(' · ').map((item) => item.trim()).filter(Boolean);
          return (
            <div key={group.name} className="skill-card">
              <dt>{group.name}</dt>
              <dd>
                {items.map((item) => (
                  <span key={item} className="tool-pill">{item}</span>
                ))}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
