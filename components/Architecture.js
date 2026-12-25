// Draws how a system works, input to output. The step marked `decision` gets a
// labelled box, the way a detector marks what it found.
function Pipeline({ steps, label }) {
  return (
    <div className="pipeline" data-name="architecture" data-file="components/Architecture.js">
      <ol aria-label={`How ${label} works`}>
        {steps.map((step) => {
          const content = (
            <>
              <span className="pipeline-step">{step.label}</span>
              <span className="pipeline-note">{step.note}</span>
            </>
          );
          return (
            <li key={step.label} className={step.decision ? 'is-decision' : undefined}>
              {step.decision ? <span className="pipeline-box">{content}</span> : content}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
