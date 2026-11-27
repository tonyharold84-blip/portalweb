import "./ActivityCard.css";

export default function ActivityCard({ activity }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("es-PE", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const categoryColors = {
    Institucional: "#00f3ff",
    Académico: "#7b2ff7",
    Capacitación: "#00ff88",
  };

  return (
    <div className="activity-card">
      <div className="activity-header">
        <span
          className="activity-category"
          style={{
            color: categoryColors[activity.category] || "#00f3ff",
            borderColor: categoryColors[activity.category] || "#00f3ff",
          }}
        >
          {activity.category}
        </span>
        <span className="activity-date">📅 {formatDate(activity.date)}</span>
      </div>
      <h3 className="activity-title">{activity.title}</h3>
      <p className="activity-description">{activity.description}</p>
    </div>
  );
}

