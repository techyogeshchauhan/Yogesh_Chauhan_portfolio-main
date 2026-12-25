const awards = [
  {
    title: 'First place, university-level hackathon',
    desc: 'Led a team of four at the AI Impact Summit 2026 Pre-Summit Event. We built AlumniSync, an AI-enabled platform for alumni scheduling and engagement.'
  },
  {
    title: 'Top 75, state-level Emerging Technology Hackathon',
    desc: 'Selected by the Department of IT, Government of Uttarakhand, and UPES Dehradun for a tourism guide that combines voice AI, computer vision and GenAI.'
  }
];

// Leave `url` out when there is no public certificate to link to.
const certificates = [
  { name: 'NEP 2020 Orientation and Sensitization Programme (grade A+)', source: 'July 2026' },
  { name: 'AWS Academy Graduate, Data Engineering', source: 'February 2025', url: 'https://www.credly.com/earner/earned/badge/f2eea86b-aa0a-4743-b207-8724225bbdac' },
  { name: 'AWS Educate Machine Learning Foundations', source: 'February 2025', url: 'https://www.credly.com/earner/earned/badge/3116cfbb-2153-4191-9591-d42609ac3616' },
  { name: 'Foundations: Data, Data, Everywhere (Google)', source: 'Coursera, January 2025', url: 'https://drive.google.com/file/d/1cFHlsrLPr25PgJ5GCf_3n09szd28iw9C/view?usp=drive_link' },
  { name: 'RAG App Development with LangChain and Streamlit', source: 'Analytics Vidhya', url: 'https://drive.google.com/file/d/172tho8ytMStsSssCmr1_wNF371N77139/view?usp=drive_link' },
  { name: 'Introduction to NLP', source: 'Analytics Vidhya', url: 'https://drive.google.com/file/d/1dr2F49n5ESrl4CK9Vl6hB17eLvCsvcPR/view?usp=drive_link' },
  { name: 'Introduction to Tableau', source: 'Simplilearn SkillUp', url: 'https://drive.google.com/file/d/1bOrj7pRDOkp13vxO6hEWtl0SQ50w5TJQ/view?usp=drive_link' },
  { name: 'Cybersecurity', source: 'Skill India, Tech Mahindra Foundation', url: 'https://drive.google.com/file/d/1R1swEYB2k99UrjqhTdOSbWEImka7DEqC/view?usp=drive_link' },
  { name: 'Course on Computer Concepts (CCC)', source: 'NIELIT', url: 'https://drive.google.com/file/d/1LF6lHngJrJQLFm0DwZ95oY3a57bHX8Ul/view?usp=drive_link' }
];

function Credentials() {
  return (
    <section id="credentials" className="section section-panel" data-name="credentials" data-file="components/Credentials.js">
      <div className="wrap">
        <div className="section-head">
          <h2>Awards and certificates</h2>
        </div>
        <div className="credentials">
          <div>
            <h3>Hackathons</h3>
            <ul className="awards">
              {awards.map((award) => (
                <li key={award.title}>
                  <h4>{award.title}</h4>
                  <p>{award.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Certificates</h3>
            <ul className="certificates">
              {certificates.map((certificate) => (
                <li key={certificate.name}>
                  <span>
                    {certificate.url ? (
                      <a href={certificate.url} target="_blank" rel="noopener noreferrer">
                        {certificate.name}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      certificate.name
                    )}
                  </span>
                  <span>{certificate.source}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
