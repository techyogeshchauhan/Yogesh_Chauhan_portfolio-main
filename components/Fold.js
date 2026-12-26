// A title that opens to show more. The browser handles the click, the keyboard and
// find-in-page; styles.css slides it open.
function Fold({ title, note, open, children }) {
  return (
    <details className="fold" open={open}>
      <summary>
        <h3>{title}</h3>
        {note && <p>{note}</p>}
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
