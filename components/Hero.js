// index.html shows a static copy of this section while React loads.
// Change the text in both places.
function Hero() {
  return (
    <section id="home" className="hero on-backdrop" data-name="hero" data-file="components/Hero.js">
      <div className="wrap">
        <div className="hero-text">
          <h1>
            <span>Yogesh</span> <span>Chauhan</span>
          </h1>
          <p className="hero-lede">
            I’m a computer science lecturer and AI developer in Uttarakhand, India. I build vision,
            retrieval and GenAI systems that run outside the notebook, and teach students to do the
            same.
          </p>
          <div className="hero-actions">
            <a className="button" href="#work">See my work</a>
            <a
              className="button button-quiet"
              href="trickle/assets/Yogesh_Chauhan_Resume.pdf"
              download="Yogesh_Chauhan_Resume.pdf"
            >
              Download résumé
            </a>
          </div>
        </div>
        <div className="hero-figure">
          <img
            className="hero-portrait"
            src="trickle/assets/portrait.webp"
            width="900"
            height="1112"
            alt="Portrait of Yogesh Chauhan"
          />
          {/* A detection box drawn around the face, like the ones in the work below */}
          <div className="detect" aria-hidden="true">
            <span className="detect-tag">
              <span>Researcher</span>
              <span>Lecturer</span>
              <span>AI developer</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
