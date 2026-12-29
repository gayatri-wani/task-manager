export default function Blobs() {
  return (
    <div className="blobs" aria-hidden="true">
      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
        <i key={n} className={`blob b${n}`} />
      ))}
    </div>
  );
}