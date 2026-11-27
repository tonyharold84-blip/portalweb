import { useCMS } from "../context/CMSContext";
import ActivityCard from "../components/ActivityCard";
import "./Actividades.css";

export default function Actividades() {
  const { activities } = useCMS();
  const published = activities
    .filter((a) => a.published)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          <span className="gradient-text">📅 Actividades del CETPRO</span>
        </h1>
        <p className="page-subtitle">
          Mantente informado sobre nuestros eventos, ferias, talleres y
          ceremonias. ¡Participa activamente en nuestra comunidad educativa!
        </p>
      </div>
      <div className="activities-list">
        {published.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
      {published.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <p>No hay actividades publicadas en este momento.</p>
        </div>
      )}
    </div>
  );
}

