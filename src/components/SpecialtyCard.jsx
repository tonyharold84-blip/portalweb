import "./SpecialtyCard.css";

export default function SpecialtyCard({ specialty, onEnroll }) {
  const percentFull = Math.round((specialty.enrolled / specialty.slots) * 100);

  return (
    <div className="specialty-card">
      <div className="card-glow"></div>
      <div className="card-icon">{specialty.icon}</div>
      <h3 className="card-title">{specialty.title}</h3>
      <p className="card-description">{specialty.description}</p>
      <div className="card-details">
        <div className="detail">
          <span className="detail-label">⏱️ Duración</span>
          <span className="detail-value">{specialty.duration}</span>
        </div>
        <div className="detail">
          <span className="detail-label">📅 Horario</span>
          <span className="detail-value">{specialty.schedule}</span>
        </div>
      </div>
      <div className="card-capacity">
        <div className="capacity-bar">
          <div
            className="capacity-fill"
            style={{ width: `${percentFull}%` }}
          ></div>
        </div>
        <span className="capacity-text">
          {specialty.enrolled}/{specialty.slots} vacantes ocupadas
        </span>
      </div>
      {onEnroll && specialty.enrolled < specialty.slots && (
        <button className="enroll-btn" onClick={() => onEnroll(specialty)}>
          ✨ Inscribirse
        </button>
      )}
      {specialty.enrolled >= specialty.slots && (
        <span className="full-badge">🔒 Vacantes agotadas</span>
      )}
    </div>
  );
}

