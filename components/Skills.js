function Skills() {
  try {
    const skillCategories = [
      {
        title: 'Teaching & Pedagogy',
        icon: 'graduation-cap',
        skills: ['AI/ML Instruction', 'Data Science', 'Python Programming', 'DBMS', 'Computer Vision', 'NLP', 'Outcome-Based Education', 'NEP 2020']
      },
      {
        title: 'AI, ML & GenAI',
        icon: 'brain',
        skills: ['NLP', 'LLMs', 'RAG Pipeline Development', 'Supervised Learning', 'Reinforcement Learning', 'Generative AI', 'Prompt Engineering']
      },
      {
        title: 'Computer Vision',
        icon: 'scan-eye',
        skills: ['YOLOv8', 'OpenCV', 'Object Detection', 'Lip Reading', 'Scene Understanding', 'Image Processing']
      },
      {
        title: 'Web & Programming',
        icon: 'code',
        skills: ['Python', 'PHP', 'JavaScript', 'C++', 'Java', 'Flask', 'Django', 'FastAPI', 'React.js']
      },
      {
        title: 'Data & Databases',
        icon: 'database',
        skills: ['MySQL', 'MongoDB', 'FAISS (Vector DB)', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch']
      },
      {
        title: 'Cloud & Tools',
        icon: 'cloud',
        skills: ['AWS (Data Engineering)', 'Azure AI Studio', 'Git', 'Docker', 'Tableau', 'Power BI', 'Google Classroom', 'LaTeX']
      }
    ];

    const strengths = [
      {
        title: 'Academic & Applied Research',
        desc: 'Published peer-reviewed research and continuously exploring Trustworthy AI, LLM reasoning, and Multimodal systems.'
      },
      {
        title: 'Full-Stack AI Implementation',
        desc: 'Connecting models with APIs, dashboards, databases, and operational validation instead of stopping at notebooks.'
      },
      {
        title: 'Mentorship & Education',
        desc: 'Committed to fostering a strong research culture and mentoring students in practical, NEP 2020 aligned AI education.'
      }
    ];

    return (
      <section
        id="skills"
        className="section-padding bg-[var(--primary-color)]"
        data-name="skills"
        data-file="components/Skills.js"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <p className="text-sm font-semibold text-[var(--accent-color)] uppercase mb-3">
              Skills
            </p>
            <h2 className="section-title">
              Technical Stack
            </h2>
            <p className="section-subtitle">
              A practical toolkit for building intelligent products, from model development to deployment-ready interfaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12" data-aos="fade-up">
            {skillCategories.map((category) => (
              <div key={category.title} className="card">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-lg bg-[var(--background-dark)] text-[var(--accent-color)] flex items-center justify-center">
                    <span className={`icon-${category.icon} text-xl`}></span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" data-aos="fade-up" data-aos-delay="100">
            {strengths.map((item) => (
              <div key={item.title} className="p-5 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)]">
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-0">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Skills component error:', error);
    return null;
  }
}
