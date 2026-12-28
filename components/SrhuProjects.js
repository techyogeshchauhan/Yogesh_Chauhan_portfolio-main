// Keep the contribution and the implementation separate for collaborative projects.
const srhuProjects = [
  {
    tag: 'Speech AI',
    badge: 'On-Device',
    title: 'Vaani AI · Offline speech assistance',
    role: 'I worked on the speech pipeline for an Android app that repeats a speaker’s words in a synthesised voice. Recognition and playback run entirely on the phone.',
    system: 'Trimming recordings can cut off quiet consonants. We used Silero to detect when the speaker pauses, then sent the whole recording to the recogniser. The app loads just one speech model at a time for recognition and uses Supertonic for playback.',
    research: 'We compared models on electrolarynx recordings and selected IndicConformer for Hindi and Hinglish and Parakeet for English. Device tests measure latency and memory use and check for feedback from the speaker.',
    tools: 'Flutter, Dart, sherpa-onnx and quantised speech models',
    link: { href: 'https://github.com/techyogeshchauhan/vani-ai', label: 'Explore Vaani AI on GitHub' }
  },
  {
    tag: 'Medical Imaging',
    badge: 'Explainable AI',
    title: 'RetinaAI · Explainable retinal image grading',
    role: 'I contributed to a research prototype that lets a reviewer compare photographs of the left and right retina side by side. It checks each image for focus, illumination, contrast and field of view before grading.',
    system: 'A ResNet50 model estimates probabilities across five diabetic retinopathy grades. A Grad-CAM overlay shows which regions influenced the output. The reviewer can compare the overlay with the original photograph and record an independent assessment.',
    research: 'The evaluation includes confusion matrices and per-class results on APTOS images. These help identify which grades the model confuses. A clinician reviews the results.',
    tools: 'Python, TensorFlow, OpenCV, ResNet50 and Grad-CAM',
    link: { href: 'https://github.com/techyogeshchauhan/ratinopathy', label: 'View the RetinaAI project' }
  },
  {
    tag: 'Clinical CDSS',
    badge: 'Offline BM25',
    title: 'STW Neo · Neonatal decision support',
    role: 'I helped turn six ICMR and DHR Standard Treatment Workflows into interactive assessments. The app covers neonatal triage, respiratory distress, hypoglycaemia, retinopathy of prematurity, kangaroo mother care and antenatal corticosteroids.',
    system: 'When clinicians select several topics, the app asks shared questions once. Rules determine which questions appear next. The assessment works offline and queues de-identified records for synchronisation.',
    research: 'The reference assistant ranks passages on the device using BM25 and clinical synonyms. Each match opens the original PDF at the highlighted passage. If the documents do not cover a question, the assistant says so.',
    tools: 'Flutter, Dart, Python, PyMuPDF and BM25',
    link: { href: 'https://stwneo.epulse.in/#/home', label: 'Open the STW Neo app' }
  },
  {
    tag: 'University Portal',
    title: 'Campus Capture · SRHU events and faculty research',
    image: { src: 'trickle/assets/campus-capture.jpg', alt: 'Campus Capture home screen with proposal submission and review options' },
    caption: 'SRHU Campus Capture',
    role: 'I worked on the university portal for proposing, reviewing and documenting events. Teachers can attach supporting files, save drafts and revise a proposal after feedback. Directors can review the history and generate a completion report.',
    system: 'The research module tracks papers, books, patents and their co-authors. DOI lookup and spreadsheet imports help faculty enter records. Reviewers can check submissions, summarise work by academic year and export faculty CVs and accreditation reports.',
    tools: 'React, FastAPI, MongoDB, ReportLab and openpyxl',
    link: { href: 'https://sst.vedam.dev/', label: 'Visit Campus Capture' }
  },
  {
    tag: 'Conference Ops',
    title: 'CONE · Conference operations and registration',
    role: 'I contributed to the administration dashboard for the Conference Operations & Networking Environment, used for the 21st Uttarakhand State Science and Technology Conference.',
    system: 'Organisers can import institutional spreadsheets, preview column mappings and correct rejected rows without restarting the import. The dashboard tracks abstracts, checks for venue conflicts and publishes sessions to the participant app. Entry passes and single-use meal coupons connect registrations to on-site operations.',
    tools: 'React, TypeScript, Express, Firebase Authentication and Cloud Firestore',
    link: { href: 'https://cone.vedam.dev/', label: 'View the CONE sign-in page' }
  },
  {
    tag: 'Knowledge Platform',
    badge: '180 Publications',
    title: 'Vedam · Vedic Knowledge & Technology',
    image: { src: 'trickle/assets/vedam.jpg', alt: 'The bilingual Vedic Knowledge and Technology website' },
    caption: 'Vedam home page',
    role: 'I contributed to a bilingual website where readers can explore Vedic literature, Sanskrit, yoga and modern research in English and Hindi.',
    system: (
      <>
        The <ExternalLink href="https://vedam.dev/shodh-sangrah">research collection</ExternalLink> brings
        together <strong>180 academic publications</strong>. Readers can search titles and summaries
        in either language, filter by subject and follow a citation to the original work. Reading
        notes explain what each study can establish and where the evidence is limited.
      </>
    ),
    link: { href: 'https://vedam.dev/', label: 'Explore Vedam' }
  },
  {
    tag: 'EdTech',
    title: 'SANYOD · Sankhya Yog Darshan',
    image: { src: 'trickle/assets/sanyod.jpg', alt: 'SANYOD catalogue entry page for courses taught in Hindi' },
    caption: 'SANYOD course platform',
    role: 'I worked on rebuilding a PHP and MySQL learning platform for people studying Sanskrit, philosophy and yoga in Hindi.',
    system: 'The project connects the course and book catalogues to enrolment, UPI payments and a personal library. Learners can return to recorded lessons and study materials. Administrators manage programmes, uploads and access through a separate dashboard.',
    tools: 'TypeScript, React, Node.js, Express and MongoDB',
    link: { href: 'https://sanyod.voi.org.in/', label: 'Visit SANYOD' }
  },
  {
    tag: 'Web Platform',
    title: 'AstroWala.com · Services and product website',
    image: { src: 'trickle/assets/astrowala.jpg', alt: 'AstroWala homepage with service information and consultation booking' },
    caption: 'AstroWala public website',
    role: 'I contributed to the public website and product landing pages. Visitors can compare services, browse products and courses, or request a consultation.',
    system: 'The site connects Hindi product pages and ordering options with an English service catalogue. Sign-in and registration take visitors to AstroWala.world.',
    link: { href: 'https://astrowala.com/', label: 'Visit AstroWala.com' }
  },
  {
    tag: 'Web Platform',
    title: 'AstroWala.world · Courses, webinars and consultations',
    role: 'I worked on the companion platform where learners can explore recorded courses, find a live webinar and access their accounts.',
    system: 'The platform groups learning options and individual services in one catalogue. Visitors can browse a course, choose a consultation call or request a personalised report.',
    link: { href: 'https://astrowala.world/', label: 'Visit AstroWala.world' }
  },
  {
    tag: 'Civic Tech',
    badge: 'Bilingual',
    title: 'Juvenile Justice Commission · District compliance reporting',
    role: 'I contributed to a bilingual reporting portal for the Bikaner Division. It brings together reporting formats and statutory compliance reports from Bikaner, Sri Ganganagar, Hanumangarh and Churu.',
    system: 'District officers and reviewers can choose a district and information category, then open the relevant form or report. The interface provides Hindi and English navigation, adjustable text size and separate views for different responsibilities.'
  }
];

function SrhuProjects() {
  return (
    <section id="srhu" aria-labelledby="srhu-title" data-name="srhu-projects" data-file="components/SrhuProjects.js">
      <SectionHead
        id="srhu-title"
        index="02"
        title="Projects at SRHU"
        subtitle="10 applied AI and software systems at CAIR, Swami Rama Himalayan University"
      />
      <div className="card-stack">
        {srhuProjects.map((project, index) => (
          <Project key={project.title} project={project} open={index === 0} />
        ))}
      </div>
    </section>
  );
}
