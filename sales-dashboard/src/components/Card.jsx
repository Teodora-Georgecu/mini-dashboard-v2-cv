export default function Card({ title, value, darkMode }) {
  return (
    <div className={`card text-center mb-3 ${darkMode ? "card-dark" : ""}`}>
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{value}</p>
      </div>
    </div>
  );
}