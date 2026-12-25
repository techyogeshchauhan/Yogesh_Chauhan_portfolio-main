const leadProject = {
  title: 'Electricity meter seal detection',
  body: [
    <>
      Checking meter seals by hand is slow and inconsistent. I trained a YOLOv8 detector that finds
      the terminal seals in a field photo with <strong>97% accuracy</strong>, then logs a yes or no
      for each meter in an Excel audit record.
    </>,
    'I worked on data preparation, training, validation under field conditions and the output automation, during an internship at Assetplus Consulting.'
  ],
  tools: 'Python, YOLOv8, OpenCV and Pandas',
  steps: [
    { label: 'Capture', note: 'Meter photo' },
    { label: 'Detect', note: 'YOLOv8 model', decision: true },
    { label: 'Validate', note: 'Confidence threshold' },
    { label: 'Classify', note: 'Seal present or missing' },
    { label: 'Log', note: 'Excel audit record' }
  ]
};

const featuredProjects = [
  {
    title: 'Solar Suvidha energy trading',
    body: [
      'People who produce solar energy and people who want to buy it need an open way to find, verify and settle a trade. This live peer-to-peer platform matches them, verifies trades with tokens and tracks everything on dashboards.',
      <>
        As full-stack developer I designed <strong>more than 25 REST APIs</strong>, the matching
        logic, the dashboards and the database workflows. The APIs are ready for blockchain
        integration.
      </>
    ],
    tools: 'PHP, MySQL, Bootstrap and jQuery',
    link: { href: 'https://solar-suvidha.in/p2p/frontend/login.php', label: 'Open the live platform' },
    steps: [
      { label: 'Log in', note: 'Buyer or seller' },
      { label: 'Request', note: 'Energy requirement' },
      { label: 'Match', note: 'Priority scoring engine', decision: true },
      { label: 'Verify', note: 'Token check' },
      { label: 'Settle', note: 'Settlement workflow' }
    ]
  },
  {
    title: 'Dot Net Tricks support chatbot',
    body: [
      'Website visitors needed faster answers without adding to the support team’s load. This chatbot answers common questions in real time and passes on the ones that need a person.',
      'I designed the conversation workflow, the backend APIs, the response pipeline and the link to live support.'
    ],
    tools: 'Azure AI, Azure OpenAI, Python, FastAPI and React',
    link: { href: 'https://schlorhat-ai-support-front.onrender.com/', label: 'Open the live chatbot' },
    steps: [
      { label: 'Ask', note: 'Website visitor' },
      { label: 'Route', note: 'FastAPI' },
      { label: 'Look up', note: 'FAQ and support data' },
      { label: 'Answer', note: 'Azure OpenAI', decision: true },
      { label: 'Reply', note: 'Response or escalation' }
    ]
  },
  {
    title: 'Multimodal RAG chatbot',
    body: [
      'Chatbots lose context when a question spans documents and images. This one reads both, retrieves the closest matches and answers from what it found.',
      'I implemented the retrieval, backend integration, prompt orchestration and response grounding.'
    ],
    tools: 'Python, Flask, LangChain, FAISS, MongoDB and the Gemini API',
    link: { href: 'https://github.com/techyogeshchauhan/Multimodel-Rag-System', label: 'View the code' },
    steps: [
      { label: 'Upload', note: 'PDF, DOC or image' },
      { label: 'Extract', note: 'Text and visual signals' },
      { label: 'Embed', note: 'Vector representation' },
      { label: 'Retrieve', note: 'FAISS similarity search', decision: true },
      { label: 'Generate', note: 'Grounded answer' }
    ]
  }
];

const moreProjects = [
  {
    title: 'MindCare AI',
    summary: 'Depression detection from audio, video and text',
    body: [
      'Signs of depression show up in facial expression, tone of voice and wording at the same time. MindCare AI combines all three in an ensemble classifier trained on the DAIC-WOZ dataset.',
      'I led model development, dataset integration and the Flask backend.'
    ],
    tools: 'Python, Flask, MongoDB, TensorFlow and CNNs',
    steps: [
      { label: 'Input', note: 'Audio, video and text' },
      { label: 'Extract', note: 'CNN features' },
      { label: 'Classify', note: 'Ensemble model', decision: true },
      { label: 'Predict', note: 'Depression prediction' },
      { label: 'Log', note: 'Dashboard' }
    ]
  },
  {
    title: 'Uttarakhand tourism guide',
    summary: 'Voice and vision travel help in Hindi, Garhwali, Kumaoni and English',
    body: [
      'Visitors need local guidance in a language they speak. This prototype recognises landmarks, takes spoken questions and plans an itinerary. It reached the top 75 in a state-level hackathon.',
      'I built the solution concept, the computer vision flow, the voice interaction and the pitch prototype.'
    ],
    tools: 'Flask, React, OpenCV, speech AI, and the Gemini and OpenAI APIs',
    steps: [
      { label: 'Ask', note: 'Voice or image' },
      { label: 'Recognise', note: 'Landmark' },
      { label: 'Plan', note: 'GenAI planning', decision: true },
      { label: 'Translate', note: 'Regional language' },
      { label: 'Guide', note: 'Itinerary' }
    ]
  },
  {
    title: 'Lip reading without audio',
    summary: 'Speech recognition from lip movement alone',
    body: [
      'Speech recognition fails where there is noise or no sound at all. This research prototype predicts text from video of the mouth, using a CNN and temporal modelling inspired by Auto-AVSR.',
      'I explored the model architecture, preprocessing and inference workflow.'
    ],
    tools: 'Python, PyTorch, CNNs and temporal convolutional networks',
    link: { href: 'https://github.com/techyogeshchauhan/Lipreading_using_Temporal_Convolutional_Networks', label: 'View the code' },
    steps: [
      { label: 'Capture', note: 'Video frames' },
      { label: 'Crop', note: 'Mouth region' },
      { label: 'Encode', note: 'CNN features' },
      { label: 'Read', note: 'Temporal model', decision: true },
      { label: 'Write', note: 'Predicted text' }
    ]
  },
  {
    title: 'Wildfire and smoke detection',
    summary: 'Early visual warning from camera feeds',
    body: [
      'Finding a fire early cuts response time and damage. This system watches a camera feed for fire and smoke, using YOLO trained on the D-Fire dataset.',
      'I implemented the model pipeline, the detection flow and the real-time alert concept.'
    ],
    tools: 'Python, YOLO and OpenCV',
    link: { href: 'https://github.com/techyogeshchauhan/wildfire-detection/tree/master', label: 'View the code' },
    image: {
      src: 'trickle/assets/wildfire-detection.webp',
      width: 341,
      height: 223,
      alt: 'Grass fire with heavy smoke. Detection boxes mark the flames and the smoke.'
    },
    steps: [
      { label: 'Watch', note: 'Camera feed' },
      { label: 'Process', note: 'Video frames' },
      { label: 'Detect', note: 'YOLO model', decision: true },
      { label: 'Classify', note: 'Fire or smoke' },
      { label: 'Alert', note: 'Real-time warning' }
    ]
  },
  {
    title: 'Crop recommendation',
    summary: 'Suitable crops from soil and weather data',
    body: [
      'Farmers need crop choices backed by local conditions. This model recommends a crop from soil and climate measurements.',
      'I handled preprocessing, training, evaluation and the recommendation logic.'
    ],
    tools: 'Python, scikit-learn and Pandas',
    link: { href: 'https://github.com/techyogeshchauhan/Crop-Recommendation-System-using-Machine-Learning', label: 'View the code' },
    steps: [
      { label: 'Collect', note: 'Soil and weather data' },
      { label: 'Prepare', note: 'Preprocessing' },
      { label: 'Score', note: 'Trained model', decision: true },
      { label: 'Predict', note: 'Crop' },
      { label: 'Recommend', note: 'Decision support' }
    ]
  }
];

function ProjectBody({ project }) {
  return (
    <div className="project-body">
      {project.body.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <p className="project-tools">Built with {project.tools}.</p>
    </div>
  );
}

function ProjectLink({ project }) {
  return (
    <p className="project-links">
      <ExternalLink href={project.link.href}>
        {project.link.label}
        <span className="visually-hidden"> for {project.title}</span>
      </ExternalLink>
    </p>
  );
}

function Projects() {
  return (
    <section id="work" className="section section-panel" data-name="projects" data-file="components/Projects.js">
      <div className="wrap">
        <div className="section-head">
          <h2>Systems I’ve built</h2>
          <p>Each project is drawn as its pipeline. The boxed step is the one that makes the call.</p>
        </div>

        <article className="project project-lead">
          <figure>
            <img
              src="trickle/assets/meter-seal-detection.webp"
              width="840"
              height="1120"
              loading="lazy"
              alt="An electricity meter in the field, with green detection boxes around the seals on its left and right sides"
            />
            <figcaption>
              Detection output on a field photo. Each green box marks a seal and its confidence score.
            </figcaption>
          </figure>
          <div className="project-text">
            <h3>{leadProject.title}</h3>
            <ProjectBody project={leadProject} />
          </div>
          <Pipeline steps={leadProject.steps} label={leadProject.title} />
        </article>

        {featuredProjects.map((project) => (
          <article key={project.title} className="project project-row">
            <div className="project-text">
              <div>
                <h3>{project.title}</h3>
                <ProjectLink project={project} />
              </div>
              <ProjectBody project={project} />
            </div>
            <Pipeline steps={project.steps} label={project.title} />
          </article>
        ))}

        <div className="more-projects">
          <h3>More projects</h3>
          {moreProjects.map((project) => (
            <details key={project.title}>
              <summary>
                <h4>{project.title}</h4>
                <p>{project.summary}</p>
                <Icon name="chevron" />
              </summary>
              <div className="more-detail">
                <div className="more-detail-text">
                  {project.image && (
                    <figure>
                      <img {...project.image} loading="lazy" />
                    </figure>
                  )}
                  <div className="more-detail-body">
                    <ProjectBody project={project} />
                    {project.link && <ProjectLink project={project} />}
                  </div>
                </div>
                <Pipeline steps={project.steps} label={project.title} />
              </div>
            </details>
          ))}
          <p className="project-links more-footer">
            <ExternalLink href="https://github.com/techyogeshchauhan">See all my code on GitHub</ExternalLink>
          </p>
        </div>
      </div>
    </section>
  );
}
