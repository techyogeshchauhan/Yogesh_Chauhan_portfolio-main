// Both project sections use Project. Images, evaluation notes, tags and flows are optional.
const selectedProjects = [
  {
    tag: 'Computer Vision',
    badge: '97% Accuracy',
    title: 'Electricity meter seal detection',
    image: {
      src: 'trickle/assets/meter-seal-detection.webp',
      width: 840,
      height: 1120,
      alt: 'An electricity meter in the field, with green detection boxes around the seals on its left and right sides'
    },
    caption: 'Detection output on a field photo. Each green box marks a seal.',
    problem: 'Checking meter seals by hand is slow and inconsistent.',
    system: (
      <>
        A YOLOv8 detector finds the terminal seals in a field photo with <strong>97% accuracy</strong>,
        then logs a yes or no for each meter in an Excel audit record.
      </>
    ),
    role: 'I worked on data preparation, training, validation under field conditions and the output automation, during an internship at Assetplus Consulting.',
    tools: 'Python, YOLOv8, OpenCV and Pandas',
    flow: ['Meter photo', 'YOLOv8 model', 'Confidence threshold', 'Seal present or missing', 'Excel audit record']
  },
  {
    tag: 'GenAI & RAG',
    badge: 'Multimodal',
    title: 'Multimodal RAG chatbot for documents and images',
    image: {
      src: 'trickle/assets/scene-rag.webp',
      width: 1024,
      height: 768,
      alt: 'Stacks of paper and landscape photographs sorted on a dark table with two magnifying glasses'
    },
    caption: 'AI-generated picture',
    problem: 'Chatbots lose context when a question spans documents and images.',
    system: 'This one reads both, retrieves the closest matches and answers from what it found.',
    role: 'I implemented the retrieval, backend integration, prompt orchestration and response grounding.',
    tools: 'Python, Flask, LangChain, FAISS, MongoDB and the Gemini API',
    flow: ['PDF, DOC or image', 'Text and visual signals', 'Vector representation', 'FAISS similarity search', 'Grounded answer'],
    link: { href: 'https://github.com/techyogeshchauhan/Multimodel-Rag-System', label: 'View the code' }
  },
  {
    tag: 'Multimodal AI',
    badge: 'DAIC-WOZ',
    title: 'MindCare AI: depression detection from audio, video and text',
    image: {
      src: 'trickle/assets/art-mindcare.svg',
      width: 1280,
      height: 720,
      alt: 'Three signals, for audio, video and text, meeting in one model'
    },
    caption: 'Illustration of the approach',
    problem: 'Signs of depression show up in facial expression, tone of voice and wording at the same time.',
    system: 'MindCare AI combines all three in an ensemble classifier trained on the DAIC-WOZ dataset.',
    role: 'I led model development, dataset integration and the Flask backend.',
    tools: 'Python, Flask, MongoDB, TensorFlow and CNNs',
    flow: ['Audio, video and text', 'CNN features', 'Ensemble model', 'Depression prediction', 'Dashboard']
  },
  {
    tag: 'Speech & Vision',
    badge: 'Auto-AVSR Inspired',
    title: 'Lip reading without audio',
    image: {
      src: 'trickle/assets/art-lipreading.svg',
      width: 1200,
      height: 800,
      alt: 'A mouth outlined with tracked points inside a detection box, over a flat sound wave'
    },
    caption: 'Illustration of the approach',
    problem: 'Speech recognition fails where there is noise or no sound at all.',
    system: 'This research prototype predicts text from video of the mouth, using a CNN and temporal modelling inspired by Auto-AVSR.',
    role: 'I explored the model architecture, preprocessing and inference workflow.',
    tools: 'Python, PyTorch, CNNs and temporal convolutional networks',
    flow: ['Video frames', 'Mouth region', 'CNN features', 'Temporal model', 'Predicted text'],
    link: { href: 'https://github.com/techyogeshchauhan/Lipreading_using_Temporal_Convolutional_Networks', label: 'View the code' }
  }
];

const otherProjects = [
  {
    tag: 'Hackathon Winner',
    badge: '1st Place',
    title: 'AlumniSync · Alumni scheduling and engagement',
    role: 'I led a four-person team that won first place at the university hackathon ahead of the AI Impact Summit 2026.',
    system: 'Our platform combines an alumni directory, event calendar and jobs board. Organisers can create events, send notifications and track responses. Alumni can maintain profiles, find opportunities and RSVP to events.',
    tools: 'Python, Flask, MongoDB and Celery',
    link: { href: 'https://github.com/techyogeshchauhan/alumni-scheduler', label: 'View AlumniSync on GitHub' }
  },
  {
    tag: 'GIS & Analytics',
    title: 'Smart meter mapping and power outage analysis',
    role: 'At Assetplus Consulting, I worked on smart meter analytics and GIS mapping, documented the APC GIS Portal and reviewed how the GESCOM peer-to-peer energy trading platform processes transactions.',
    system: 'The mapping application reads meter, distribution transformer and feeder records from separate Excel sheets. It uses their coordinates and network identifiers to place them on a map for inspection.',
    tools: 'Python, Flask, Excel and GIS',
    link: { href: 'https://github.com/techyogeshchauhan/apc_project_Gis', label: 'View the mapping project' }
  },
  {
    tag: 'Energy Platform',
    badge: '25+ REST APIs',
    title: 'Solar Suvidha: peer-to-peer energy trading',
    image: {
      src: 'trickle/assets/scene-solar.webp',
      width: 1152,
      height: 864,
      alt: 'Rooftop solar panels above a hillside town in golden evening light'
    },
    caption: 'AI-generated picture',
    problem: 'People who produce solar energy and people who want to buy it need an open way to find, verify and settle a trade.',
    system: 'This live platform matches them, verifies trades with tokens and tracks everything on dashboards. The APIs are ready for blockchain integration.',
    role: (
      <>
        As full-stack developer I designed <strong>more than 25 REST APIs</strong>, the matching logic,
        the dashboards and the database workflows.
      </>
    ),
    tools: 'PHP, MySQL, Bootstrap and jQuery',
    flow: ['Buyer or seller login', 'Energy requirement', 'Priority scoring engine', 'Token check', 'Settlement workflow'],
    link: { href: 'https://solar-suvidha.in/p2p/frontend/login.php', label: 'Open the live platform' }
  },
  {
    tag: 'Enterprise GenAI',
    title: 'Dot Net Tricks support chatbot',
    image: {
      src: 'trickle/assets/scene-support.webp',
      width: 1024,
      height: 768,
      alt: 'Headset in front of a laptop and two potted plants on a wooden desk'
    },
    caption: 'AI-generated picture',
    problem: 'Website visitors needed faster answers without adding to the support team’s load.',
    system: 'This chatbot answers common questions in real time and passes on the ones that need a person.',
    role: 'I designed the conversation workflow, the backend APIs, the response pipeline and the link to live support.',
    tools: 'Azure AI, Azure OpenAI, Python, FastAPI and React',
    flow: ['Website visitor', 'FastAPI', 'FAQ and support data', 'Azure OpenAI', 'Response or escalation'],
    link: { href: 'https://schlorhat-ai-support-front.onrender.com/', label: 'Open the live chatbot' }
  },
  {
    tag: 'Voice & Vision',
    badge: 'State Top 75',
    title: 'Uttarakhand tourism guide with voice and vision',
    image: {
      src: 'trickle/assets/scene-tourism.webp',
      width: 1152,
      height: 864,
      alt: 'Stone hill temple above a misty valley with snow peaks behind it'
    },
    caption: 'AI-generated picture',
    problem: 'Visitors need local guidance in a language they speak.',
    system: 'This prototype recognises landmarks, takes spoken questions and plans an itinerary in Hindi, Garhwali, Kumaoni and English. It reached the top 75 in a state-level hackathon.',
    role: 'I built the solution concept, the computer vision flow, the voice interaction and the pitch prototype.',
    tools: 'Flask, React, OpenCV, speech AI, and the Gemini and OpenAI APIs',
    flow: ['Voice or image', 'Landmark', 'GenAI planning', 'Regional language', 'Itinerary'],
    link: { href: 'https://github.com/techyogeshchauhan/Uttarakhand-AI', label: 'View the tourism project' }
  },
  {
    tag: 'Computer Vision',
    title: 'Wildfire and smoke detection',
    image: {
      src: 'trickle/assets/wildfire-detection.webp',
      width: 341,
      height: 223,
      alt: 'Grass fire with heavy smoke. Detection boxes mark the flames and the smoke.'
    },
    caption: 'Detection output. The boxes mark flames and smoke.',
    problem: 'Finding a fire early cuts response time and damage.',
    system: 'This system watches a camera feed for fire and smoke, using YOLO trained on the D-Fire dataset.',
    role: 'I implemented the model pipeline, the detection flow and the real-time alert concept.',
    tools: 'Python, YOLO and OpenCV',
    flow: ['Camera feed', 'Video frames', 'YOLO model', 'Fire or smoke', 'Real-time warning'],
    link: { href: 'https://github.com/techyogeshchauhan/wildfire-detection/tree/master', label: 'View the code' }
  },
  {
    tag: 'Machine Learning',
    title: 'Crop recommendation from soil and weather data',
    image: {
      src: 'trickle/assets/scene-crop.webp',
      width: 1024,
      height: 683,
      alt: 'Green terraced fields and yellow mustard flowers above dark tilled soil'
    },
    caption: 'AI-generated picture',
    problem: 'Farmers need crop choices backed by local conditions.',
    system: 'This model recommends a crop from soil and climate measurements.',
    role: 'I handled preprocessing, training, evaluation and the recommendation logic.',
    tools: 'Python, scikit-learn and Pandas',
    flow: ['Soil and weather data', 'Preprocessing', 'Trained model', 'Crop', 'Decision support'],
    link: { href: 'https://github.com/techyogeshchauhan/Crop-Recommendation-System-using-Machine-Learning', label: 'View the code' }
  }
];

function splitTools(toolsText) {
  return toolsText
    .replace(/\s+and\s+/g, ', ')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function Project({ project, open }) {
  const toolItems = project.tools ? splitTools(project.tools) : [];

  return (
    <Fold title={project.title} tag={project.tag} badge={project.badge} open={open}>
      {project.image && (
        <figure className="project-picture">
          <img
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt={project.image.alt}
            loading="lazy"
          />
          <figcaption>{project.caption}</figcaption>
        </figure>
      )}
      {project.problem ? (
        <>
          <p>{project.problem} {project.system}</p>
          <p>{project.role}</p>
        </>
      ) : (
        <>
          <p>{project.role}</p>
          <p>{project.system}</p>
        </>
      )}
      {project.research && <p>{project.research}</p>}
      {toolItems.length > 0 && (
        <div className="tool-pills" aria-label="Technologies used">
          {toolItems.map((tool) => (
            <span key={tool} className="tool-pill">{tool}</span>
          ))}
        </div>
      )}
      {project.flow && (
        <div className="flow">
          <span className="flow-label">Pipeline</span>
          <ol aria-label="How it works">
            {project.flow.map((step) => <li key={step}><span>{step}</span></li>)}
          </ol>
        </div>
      )}
      {project.link && (
        <ExternalLink href={project.link.href} className="action-link">
          <span>{project.link.label}</span>
          <span className="visually-hidden"> for {project.title}</span>
          <Icon name="external" />
        </ExternalLink>
      )}
    </Fold>
  );
}

function Projects() {
  return (
    <div id="work" data-name="projects" data-file="components/Projects.js">
      <section aria-labelledby="selected-title">
        <SectionHead
          id="selected-title"
          index="03"
          title="Selected research and projects"
          subtitle="Featured vision, multimodal and retrieval case studies"
        />
        <div className="card-stack">
          {selectedProjects.map((project, index) => (
            <Project key={project.title} project={project} open={index === 0} />
          ))}
        </div>
      </section>

      <section aria-labelledby="other-title" style={{ marginTop: '3.25rem' }}>
        <SectionHead
          id="other-title"
          index="04"
          title="Other projects and engineering work"
          subtitle="Hackathon systems, GIS tools and production web platforms"
        />
        <div className="card-stack">
          {otherProjects.map((project) => (
            <Project key={project.title} project={project} />
          ))}
        </div>
      </section>

      <ProjectArchive />
    </div>
  );
}
