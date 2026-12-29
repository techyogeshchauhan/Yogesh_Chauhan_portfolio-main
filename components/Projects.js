// All project sections use Project. Images, evaluation notes, tags and flows are optional.
const selectedProjects = [
  {
    tag: 'Computer Vision',
    badge: '97% reported accuracy',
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
        A YOLOv8 detector finds the terminal seals in a field photo with <strong>97% reported accuracy</strong>,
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
      src: 'trickle/assets/multimodal-rag.png',
      width: 1402,
      height: 1122,
      fullSizeLabel: 'View full-size diagram',
      alt: 'Multimodal RAG indexes text and image embeddings, then retrieves matches for a query and sends them to a multimodal language model to generate an answer.'
    },
    caption: 'Adapted from @bhavishya-pandit',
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
      src: 'trickle/assets/mindcare-workflow.png',
      width: 1983,
      height: 793,
      fullSizeLabel: 'View full-size diagram',
      alt: 'Interview audio is transcribed, then analysed using either a zero-shot language model or a trained deep learning model to estimate depression severity.'
    },
    caption: 'Example workflow for analysing interview transcripts. MindCare AI also uses audio and video.',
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
      src: 'trickle/assets/lip-reading-chart.png',
      width: 495,
      height: 618,
      fullSizeLabel: 'View full-size chart',
      alt: 'A grid of 32 mouth positions labelled by speech sound, including similar closed-lip shapes for b, m and p.'
    },
    caption: 'Mouth shapes for different speech sounds.',
    problem: 'Speech recognition fails where there is noise or no sound at all.',
    system: 'This research prototype predicts text from video of the mouth, using a CNN and temporal modelling inspired by Auto-AVSR.',
    role: 'I explored the model architecture, preprocessing and inference workflow.',
    tools: 'Python, PyTorch, CNNs and temporal convolutional networks',
    flow: ['Video frames', 'Mouth region', 'CNN features', 'Temporal model', 'Predicted text'],
    link: { href: 'https://github.com/techyogeshchauhan/Lipreading_using_Temporal_Convolutional_Networks', label: 'View the code' }
  },
  {
    tag: 'AI in Education',
    title: 'EduNexa · AI learning management system',
    role: 'I combined course management, assignments and progress tracking with an AI learning assistant.',
    system: 'Students can ask questions about course materials, generate summaries and practise with quizzes.',
    tools: 'React, TypeScript and Flask',
    link: { href: 'https://github.com/techyogeshchauhan/EduNexa-LIS', label: 'View EduNexa on GitHub' }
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
    image: {
      src: 'trickle/assets/smart-meter-outages.png',
      width: 570,
      height: 350,
      fullSizeLabel: 'View full-size map',
      alt: 'US map showing the share of customers without power by area, from green for 0–10% to dark red for 90–100%.'
    },
    caption: 'Example US outage map showing the percentage of customers without power.',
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
  }
];

const kumbhHelp = {
  tag: 'Mobile App',
  title: 'Kumbh Help · Mobile app and control room',
  role: 'Kumbh Help pairs a mobile assistance app with a React dashboard for control room staff.',
  system: 'Staff can manage help centres and entrance locations and coordinate teams from the dashboard.',
  link: { href: 'https://github.com/techyogeshchauhan/Kumbh', label: 'View Kumbh Help on GitHub' }
};

function splitTools(toolsText) {
  return toolsText
    .replace(/\s+and\s+/g, ', ')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function ProjectPicture({ image, caption }) {
  const picture = (
    <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
  );

  return (
    <figure
      className={image.fullSizeLabel ? 'project-picture project-diagram' : 'project-picture'}
      style={image.fullSizeLabel ? { maxWidth: image.width } : undefined}
    >
      {image.fullSizeLabel ? (
        <ExternalLink href={image.src}>
          {picture}
          <span>{image.fullSizeLabel} <Icon name="external" /></span>
        </ExternalLink>
      ) : picture}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Project({ project, open }) {
  const toolItems = project.tools ? splitTools(project.tools) : [];

  return (
    <Fold title={project.title} tag={project.tag} badge={project.badge} open={open}>
      {project.image && <ProjectPicture image={project.image} caption={project.caption} />}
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
    <div id="work" className="project-sections" data-name="projects" data-file="components/Projects.js">
      <SrhuProjects />

      <section id="ai" aria-labelledby="selected-title">
        <SectionHead
          id="selected-title"
          index="02"
          title="AI and research projects"
          subtitle="Computer vision, multimodal AI, retrieval and education"
        />
        <div className="card-stack">
          {selectedProjects.map((project, index) => (
            <Project key={project.title} project={project} open={index === 0} />
          ))}
        </div>
      </section>

      <section id="engineering" aria-labelledby="other-title">
        <SectionHead
          id="other-title"
          index="03"
          title="Engineering projects"
          subtitle="Alumni engagement, smart meter mapping and energy trading"
        />
        <div className="card-stack">
          {otherProjects.map((project) => (
            <Project key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="mobile" aria-labelledby="mobile-title">
        <SectionHead id="mobile-title" index="04" title="Mobile apps" />
        <Project project={kumbhHelp} open />
      </section>
    </div>
  );
}
