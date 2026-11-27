import { useCMS } from "../context/CMSContext";
import { useNavigate } from "react-router-dom";
import SpecialtyCard from "../components/SpecialtyCard";
import "./Especialidades.css";

export default function Especialidades() {
  const { specialties } = useCMS();
  const navigate = useNavigate();
  const published = specialties.filter((s) => s.published);

  const handleEnroll = (specialty) => {
    navigate("/inscripcion", { state: { specialtyId: specialty.id } });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          <span className="gradient-text">🎓 Nuestras Especialidades</span>
        </h1>
        <p className="page-subtitle">
          Descubre nuestras carreras técnicas certificadas. Cada especialidad
          está diseñada para brindarte las habilidades prácticas que el mercado
          laboral necesita.
        </p>
      </div>
      <div className="specialties-grid">
        {published.map((specialty) => (
          <SpecialtyCard
            key={specialty.id}
            specialty={specialty}
            onEnroll={handleEnroll}
          />
        ))}
      </div>
      {published.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <p>No hay especialidades publicadas en este momento.</p>
        </div>
      )}
    </div>
  );
}

