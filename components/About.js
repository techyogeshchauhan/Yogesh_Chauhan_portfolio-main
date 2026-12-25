function About() {
  return (
    <section className="section" aria-labelledby="about-title" data-name="about" data-file="components/About.js">
      <div className="wrap about">
        <div>
          <h2 id="about-title" className="visually-hidden">About</h2>
          <p className="about-statement">
            I work on practical AI: systems that answer real questions, inspect real images and reach
            people through an API. So far that has meant energy trading, customer support, utility
            inspection and tourism.
          </p>
        </div>

        <dl className="about-now">
          <dt>Lecturing at Haridwar University</dt>
          <dd>Computer Science and Engineering, since July 2026</dd>
          <dt>Aiming for a PhD in AI</dt>
          <dd>Trustworthy AI, LLM reasoning and AI-driven education</dd>
        </dl>
      </div>
    </section>
  );
}
