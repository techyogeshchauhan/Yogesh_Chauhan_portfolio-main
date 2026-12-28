// Shared section heading and expandable lab card components.
function SectionHead({ id, index, title, subtitle }) {
  return (
    <div className="section-head">
      <div className="section-head-main">
        {index && <span className="section-index">{index}</span>}
        <h2 id={id}>{title}</h2>
      </div>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}

function Fold({ title, note, tag, badge, open, children }) {
  return (
    <details className="lab-card" open={open}>
      <summary>
        <div className="lab-card-summary-main">
          {(tag || badge) && (
            <div className="lab-card-kicker">
              {tag && <span className="tag tag--accent">{tag}</span>}
              {badge && <span className="tag tag--lab">{badge}</span>}
            </div>
          )}
          <h3>{title}</h3>
          {note && <p className="lab-card-note">{note}</p>}
        </div>
        <span className="lab-card-toggle" aria-hidden="true">
          <Icon name="chevron" />
        </span>
      </summary>
      <div className="lab-card-body">{children}</div>
    </details>
  );
}
