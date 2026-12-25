const contactEmail = 'yogesh.chauhan.ai@gmail.com';

const emailService = {
  serviceId: 'service_f37gaaa',
  templateId: 'template_njpfg9a',
  publicKey: 'EmyjwMPqNA3YaK6xO'
};

const projectTypes = ['Machine learning', 'Computer vision', 'GenAI and RAG', 'Data dashboard', 'Full-stack AI', 'Consulting'];

const emptyForm = { name: '', email: '', message: '', projectTypes: [] };

function validateContactForm(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!form.email.trim()) errors.email = 'Enter your email address.';
  else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Enter a full email address, like name@example.com.';
  if (!form.message.trim()) errors.message = 'Write a short message.';
  return errors;
}

function mailtoLink(form) {
  const subject = encodeURIComponent('Message from your portfolio');
  const body = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.projectTypes.join(', ') || 'Not specified'}\n\n${form.message}`
  );
  return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
}

function ContactField({ name, label, value, error, onChange, multiline, ...inputProps }) {
  const Control = multiline ? 'textarea' : 'input';
  return (
    <div className="field">
      <label htmlFor={`contact-${name}`}>{label}</label>
      <Control
        id={`contact-${name}`}
        name={name}
        value={value}
        onChange={onChange}
        required
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `contact-${name}-error` : undefined}
        {...inputProps}
      />
      {error && <p id={`contact-${name}-error`} className="field-error">{error}</p>}
    </div>
  );
}

function Contact() {
  const [form, setForm] = React.useState(emptyForm);
  const [errors, setErrors] = React.useState({});
  const [status, setStatus] = React.useState('idle'); // idle, sending, sent, failed

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const handleTypeToggle = (type) => {
    setForm((previous) => ({
      ...previous,
      projectTypes: previous.projectTypes.includes(type)
        ? previous.projectTypes.filter((item) => item !== type)
        : [...previous.projectTypes, type]
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    const found = validateContactForm(form);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus('idle');
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }

    setStatus('sending');
    try {
      await window.emailjs.send(
        emailService.serviceId,
        emailService.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          project_types: form.projectTypes.join(', ') || 'Not specified',
          message: form.message
        },
        emailService.publicKey
      );
      setForm(emptyForm);
      setStatus('sent');
    } catch (error) {
      console.error('Error sending email:', error);
      setStatus('failed');
    }
  };

  return (
    <section id="contact" className="section contact on-backdrop" data-name="contact" data-file="components/Contact.js">
      <div className="wrap">
        <div className="contact-intro">
          <h2>Get in touch</h2>
          <p>
            I’m open to data science projects, AI prototypes, internships and research
            collaborations.
          </p>
          <dl className="contact-details">
            <dt>Email</dt>
            <dd><a href={`mailto:${contactEmail}`}>{contactEmail}</a></dd>
            <dt>Phone</dt>
            <dd><a href="tel:+917983124911">+91 79831 24911</a></dd>
            <dt>Location</dt>
            <dd>Haridwar, Uttarakhand</dd>
          </dl>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
          <div className="field-pair">
            <ContactField name="name" label="Name" type="text" autoComplete="name" value={form.name} error={errors.name} onChange={handleChange} />
            <ContactField name="email" label="Email" type="email" autoComplete="email" spellCheck={false} value={form.email} error={errors.email} onChange={handleChange} />
          </div>

          <fieldset>
            <legend>Project type (optional)</legend>
            <div className="choices">
              {projectTypes.map((type) => (
                <label key={type}>
                  <input
                    type="checkbox"
                    checked={form.projectTypes.includes(type)}
                    onChange={() => handleTypeToggle(type)}
                  />
                  {type}
                </label>
              ))}
            </div>
          </fieldset>

          <ContactField name="message" label="Message" multiline rows="5" value={form.message} error={errors.message} onChange={handleChange} />

          <div role="status">
            {status === 'sent' && (
              <p className="form-status">Message sent. I’ll reply to the email address you gave.</p>
            )}
            {status === 'failed' && (
              <p className="form-status is-error">
                Your message wasn’t sent. Try again, or{' '}
                <a href={mailtoLink(form)}>send it from your own email app</a>.
              </p>
            )}
          </div>

          <button type="submit" className="button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
}
