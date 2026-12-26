// Adds `is-seen` the first time an element scrolls into view. styles.css uses it
// to start an animation once. People who ask for reduced motion see the final state.
function useSeen() {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, seen];
}

// No `...rest` props here: Babel keeps its helper for them in a global that every
// component file shares, and ContactField already uses it.
function Reveal({ as: Tag = 'div', className, children, 'aria-hidden': ariaHidden }) {
  const [ref, seen] = useSeen();
  return (
    <Tag ref={ref} className={`${className} ${seen ? 'is-seen' : ''}`} aria-hidden={ariaHidden}>
      {children}
    </Tag>
  );
}

// A picture that is uncovered from left to right when it comes into view.
function Picture({ image, caption, className = '' }) {
  return (
    <Reveal as="figure" className={`picture ${className}`}>
      <div className="picture-frame">
        <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </Reveal>
  );
}
