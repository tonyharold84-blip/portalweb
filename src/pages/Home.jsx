import { Link } from "react-router-dom";
import { useCMS } from "../context/CMSContext";
import SpecialtyCard from "../components/SpecialtyCard";
import ActivityCard from "../components/ActivityCard";
import "./Home.css";

export default function Home() {
  const { specialties, activities } = useCMS();
  const publishedSpecialties = specialties.filter((s) => s.published).slice(0, 3);
  const publishedActivities = activities.filter((a) => a.published).slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb orb-1"></div>
          <div className="hero-orb orb-2"></div>
          <div className="hero-orb orb-3"></div>
          <div className="hero-grid"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">🚀 Matrículas Abiertas 2027</div>
          <h1 className="hero-title">
            Centro de Educación
            <br />
            <span className="gradient-text">Técnico-Productiva</span>
          </h1>
          <p className="hero-subtitle">
            Formamos profesionales técnicos con habilidades prácticas para el
            mundo laboral. Especialidades certificadas con docentes expertos y
            talleres equipados con tecnología moderna.
          </p>
          <div className="hero-actions">
            <Link to="/especialidades" className="btn-primary">
              🎓 Ver Especialidades
            </Link>
            <Link to="/inscripcion" className="btn-secondary">
              📝 Inscríbete Ahora
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">{specialties.filter(s => s.published).length}</span>
              <span className="stat-label">Especialidades</span>
            </div>
            <div className="stat">
              <span className="stat-number">+500</span>
              <span className="stat-label">Egresados</span>
            </div>
            <div className="stat">
              <span className="stat-number">98%</span>
              <span className="stat-label">Empleabilidad</span>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Preview */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <span className="section-icon">🎓</span> Nuestras Especialidades
          </h2>
          <Link to="/especialidades" className="see-all">
            Ver todas →
          </Link>
        </div>
        <div className="cards-grid">
          {publishedSpecialties.map((specialty) => (
            <SpecialtyCard key={specialty.id} specialty={specialty} />
          ))}
        </div>
      </section>

      {/* Activities Preview */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <span className="section-icon">📅</span> Próximas Actividades
          </h2>
          <Link to="/actividades" className="see-all">
            Ver todas →
          </Link>
        </div>
        <div className="cards-grid">
          {publishedActivities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>¿Listo para empezar tu formación técnica?</h2>
          <p>Inscríbete hoy y comienza a construir tu futuro profesional</p>
          <Link to="/inscripcion" className="btn-primary btn-lg">
            ✨ Inscríbete Ahora
          </Link>
        </div>
      </section>
    </div>
  );
}

