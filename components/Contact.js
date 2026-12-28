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
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      window.location.href = `mailto:${contactEmail}`;
    }
  };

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

  const sendViaApi = async (payload) => {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const error = new Error(data.error || `HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
  };

  const sendViaEmailJs = async (payload) => {
    if (!window.emailjs || typeof window.emailjs.send !== 'function') {
      throw new Error('EmailJS is unavailable');
    }
    await window.emailjs.send(
      emailService.serviceId,
      emailService.templateId,
      {
        from_name: payload.name,
        from_email: payload.email,
        project_types: payload.projectTypes.join(', ') || 'Not specified',
        message: payload.message
      },
      emailService.publicKey
    );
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

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      projectTypes: form.projectTypes,
      message: form.message.trim()
    };

    setStatus('sending');
    try {
      await sendViaApi(payload);
      setForm(emptyForm);
      setStatus('sent');
    } catch (apiError) {
      // Fall back to EmailJS only when the server endpoint is absent or unconfigured.
      if (apiError.status === 404 || apiError.status === 501 || apiError.status === 503) {
        try {
          await sendViaEmailJs(payload);
          setForm(emptyForm);
          setStatus('sent');
          return;
        } catch (emailJsError) {
          console.error('Fallback EmailJS error:', emailJsError);
        }
      } else {
        console.error('Error sending email via /api/contact:', apiError);
      }
      setStatus('failed');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" data-name="contact" data-file="components/Contact.js">
      <SectionHead
        id="contact-title"
        index="12"
        title="Contact"
        subtitle="Research collaborations, PhD discussions and applied AI inquiries"
      />

      <div className="contact-stack">
        <div className="contact-channels">
          <div className="contact-channel-card">
            <div className="contact-channel-icon" aria-hidden="true">
              <Icon name="mail" />
            </div>
            <div className="contact-channel-body">
              <span className="contact-channel-label">Direct Email</span>
              <a href={`mailto:${contactEmail}`} className="contact-channel-value">
                {contactEmail}
              </a>
            </div>
            <button
              type="button"
              className="copy-button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              <Icon name={copied ? 'check' : 'copy'} />
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <a href="tel:+917983124911" className="contact-channel-card contact-channel-card--link">
            <div className="contact-channel-icon" aria-hidden="true">
              <Icon name="phone" />
            </div>
            <div className="contact-channel-body">
              <span className="contact-channel-label">Phone</span>
              <span className="contact-channel-value">+91 79831 24911</span>
            </div>
            <span className="tag">IST · India</span>
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
          <div className="contact-form-header">
            <h3>Send a message</h3>
            <p>
              I welcome research collaborations and projects in speech technology, computer vision and applied AI.
            </p>
          </div>

          <div className="field-pair">
            <ContactField
              name="name"
              label="Your name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Dr. Aditi Sharma"
              value={form.name}
              error={errors.name}
              onChange={handleChange}
            />
            <ContactField
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="name@institution.edu"
              value={form.email}
              error={errors.email}
              onChange={handleChange}
            />
          </div>

          <fieldset>
            <legend>Topic or project type <span className="soft" style={{ fontWeight: 400 }}>(optional)</span></legend>
            <div className="choices">
              {projectTypes.map((type) => {
                const selected = form.projectTypes.includes(type);
                return (
                  <label key={type} className={selected ? 'choice-pill is-selected' : 'choice-pill'}>
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => handleTypeToggle(type)}
                    />
                    <span>{type}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <ContactField
            name="message"
            label="Message"
            multiline
            rows="6"
            placeholder="Share your research idea, collaboration scope, or project details..."
            value={form.message}
            error={errors.message}
            onChange={handleChange}
          />

          <div className="contact-form-footer">
            <div className="contact-form-feedback" role="status">
              {status === 'sent' && (
                <p className="form-status">Message sent. I’ll reply to the email address you gave.</p>
              )}
              {status === 'failed' && (
                <p className="form-status is-error">
                  Your message wasn’t sent. Try again, or{' '}
                  <a href={mailtoLink(form)}>send it from your own email app</a>.
                </p>
              )}
              {status === 'idle' && (
                <p className="contact-footnote">Sent directly via SMTP · Replies go to your email address</p>
              )}
            </div>

            <button type="submit" className="button" disabled={status === 'sending'}>
              <Icon name="mail" />
              <span>{status === 'sending' ? 'Sending…' : 'Send message'}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
