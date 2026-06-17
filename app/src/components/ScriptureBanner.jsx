export default function ScriptureBanner({ dropCap, text, citation, show }) {
  if (!show) return null;
  return (
    <div className="bw-verse">
      <span className="bw-verse-dropcap">{dropCap}</span>
      <p className="bw-verse-text">{text}</p>
      <div className="bw-verse-cite">— {citation}</div>
    </div>
  );
}
