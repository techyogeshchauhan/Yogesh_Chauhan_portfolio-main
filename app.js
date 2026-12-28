class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fallback" role="alert">
          <h1>This page didn’t load properly</h1>
          <p>
            Reload to try again. You can also reach me at{' '}
            <a href="mailto:yogesh.chauhan.ai@gmail.com">yogesh.chauhan.ai@gmail.com</a>.
          </p>
          <button type="button" className="button" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  // Section anchors become available only after React replaces the static intro.
  React.useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="page" data-name="portfolio-app" data-file="app.js">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <Sidebar />
      <main id="main" tabIndex="-1">
        <Intro />
        <SrhuProjects />
        <Interests />
        <Projects />
        <Research />
        <Internship />
        <Education />
        <Teaching />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
