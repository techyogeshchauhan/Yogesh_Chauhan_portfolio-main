// Draws how a system works, input to output. The step marked `decision` gets a
// labelled box, the way a detector marks what it found.
function Pipeline({ steps, label }) {
  return (
    <Reveal className="pipeline">
      <ol aria-label={`How ${label} works`}>
        {steps.map((step, index) => {
          const content = (
            <>
              <span className="pipeline-step">{step.label}</span>
              <span className="pipeline-note">{step.note}</span>
            </>
          );
          return (
            <li
              key={step.label}
              className={step.decision ? 'is-decision' : undefined}
              style={{ '--i': index }}
            >
              {step.decision ? <span className="pipeline-box">{content}</span> : content}
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}
