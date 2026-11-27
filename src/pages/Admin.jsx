import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useCMS } from "../context/CMSContext";
import "./Admin.css";

export default function Admin() {
  const {
    isAdmin,
    specialties,
    activities,
    enrollments,
    addSpecialty,
    updateSpecialty,
    deleteSpecialty,
    togglePublishSpecialty,
    addActivity,
    updateActivity,
    deleteActivity,
    togglePublishActivity,
    updateEnrollmentStatus,
    deleteEnrollment,
  } = useCMS();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [editingSpecialty, setEditingSpecialty] = useState(null);
  const [editingActivity, setEditingActivity] = useState(null);
  const [showSpecialtyForm, setShowSpecialtyForm] = useState(false);
  const [showActivityForm, setShowActivityForm] = useState(false);

  // Specialty form state
  const emptySpecialty = {
    title: "", description: "", icon: "📚", duration: "", schedule: "",
    published: false, slots: 20, enrolled: 0,
  };
  const [specialtyForm, setSpecialtyForm] = useState(emptySpecialty);

  // Activity form state
  const emptyActivity = {
    title: "", description: "", date: "", published: false, category: "Académico",
  };
  const [activityForm, setActivityForm] = useState(emptyActivity);

  if (!isAdmin) return <Navigate to="/login" replace />;

  // Stats
  const totalEnrolled = enrollments.length;
  const pendingEnrollments = enrollments.filter((e) => e.status === "pendiente").length;
  const publishedSpecialties = specialties.filter((s) => s.published).length;
  const publishedActivities = activities.filter((a) => a.published).length;

  // Specialty handlers
  const handleSpecialtySubmit = (e) => {
    e.preventDefault();
    if (editingSpecialty) {
      updateSpecialty(editingSpecialty.id, specialtyForm);
      setEditingSpecialty(null);
    } else {
      addSpecialty(specialtyForm);
    }
    setSpecialtyForm(emptySpecialty);
    setShowSpecialtyForm(false);
  };

  const startEditSpecialty = (s) => {
    setEditingSpecialty(s);
    setSpecialtyForm({ ...s });
    setShowSpecialtyForm(true);
  };

  // Activity handlers
  const handleActivitySubmit = (e) => {
    e.preventDefault();
    if (editingActivity) {
      updateActivity(editingActivity.id, activityForm);
      setEditingActivity(null);
    } else {
      addActivity(activityForm);
    }
    setActivityForm(emptyActivity);
    setShowActivityForm(false);
  };

  const startEditActivity = (a) => {
    setEditingActivity(a);
    setActivityForm({ ...a });
    setShowActivityForm(true);
  };

  const tabs = [
    { id: "dashboard", label: "📊 Dashboard", },
    { id: "specialties", label: "🎓 Especialidades" },
    { id: "activities", label: "📅 Actividades" },
    { id: "enrollments", label: "📝 Inscripciones" },
  ];

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>⚙️ Panel CMS — CETPRO</h1>
        <p>Gestiona especialidades, actividades e inscripciones</p>
      </div>

      <div className="admin-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`admin-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* DASHBOARD */}
      {activeTab === "dashboard" && (
        <div className="dashboard">
          <div className="stats-grid">
            <div className="stat-card cyan">
              <span className="stat-card-icon">🎓</span>
              <span className="stat-card-number">{publishedSpecialties}</span>
              <span className="stat-card-label">Especialidades publicadas</span>
            </div>
            <div className="stat-card purple">
              <span className="stat-card-icon">📅</span>
              <span className="stat-card-number">{publishedActivities}</span>
              <span className="stat-card-label">Actividades publicadas</span>
            </div>
            <div className="stat-card green">
              <span className="stat-card-icon">📝</span>
              <span className="stat-card-number">{totalEnrolled}</span>
              <span className="stat-card-label">Total inscripciones</span>
            </div>
            <div className="stat-card pink">
              <span className="stat-card-icon">⏳</span>
              <span className="stat-card-number">{pendingEnrollments}</span>
              <span className="stat-card-label">Pendientes de aprobar</span>
            </div>
          </div>
          <div className="dashboard-info">
            <h3>Resumen Rápido</h3>
            <ul>
              <li>Total especialidades: <strong>{specialties.length}</strong> ({publishedSpecialties} publicadas, {specialties.length - publishedSpecialties} borradores)</li>
              <li>Total actividades: <strong>{activities.length}</strong> ({publishedActivities} publicadas, {activities.length - publishedActivities} borradores)</li>
              <li>Inscripciones aprobadas: <strong>{enrollments.filter(e => e.status === "aprobado").length}</strong></li>
              <li>Inscripciones pendientes: <strong>{pendingEnrollments}</strong></li>
              <li>Inscripciones rechazadas: <strong>{enrollments.filter(e => e.status === "rechazado").length}</strong></li>
            </ul>
          </div>
        </div>
      )}

      {/* SPECIALTIES */}
      {activeTab === "specialties" && (
        <div className="admin-section">
          <div className="section-toolbar">
            <h2>🎓 Gestión de Especialidades</h2>
            <button
              className="btn-primary"
              onClick={() => {
                setEditingSpecialty(null);
                setSpecialtyForm(emptySpecialty);
                setShowSpecialtyForm(!showSpecialtyForm);
              }}
            >
              {showSpecialtyForm ? "✕ Cancelar" : "➕ Nueva Especialidad"}
            </button>
          </div>

          {showSpecialtyForm && (
            <form className="admin-form" onSubmit={handleSpecialtySubmit}>
              <h3>{editingSpecialty ? "✏️ Editar Especialidad" : "➕ Nueva Especialidad"}</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Icono (emoji)</label>
                  <input
                    type="text"
                    value={specialtyForm.icon}
                    onChange={(e) => setSpecialtyForm({ ...specialtyForm, icon: e.target.value })}
                    maxLength={4}
                  />
                </div>
                <div className="form-group" style={{ flex: 3 }}>
                  <label>Título</label>
                  <input
                    type="text"
                    value={specialtyForm.title}
                    onChange={(e) => setSpecialtyForm({ ...specialtyForm, title: e.target.value })}
                    required
                    placeholder="Nombre de la especialidad"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={specialtyForm.description}
                  onChange={(e) => setSpecialtyForm({ ...specialtyForm, description: e.target.value })}
                  rows={3}
                  required
                  placeholder="Descripción detallada de la especialidad..."
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Duración</label>
                  <input
                    type="text"
                    value={specialtyForm.duration}
                    onChange={(e) => setSpecialtyForm({ ...specialtyForm, duration: e.target.value })}
                    placeholder="Ej: 6 meses"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Vacantes</label>
                  <input
                    type="number"
                    value={specialtyForm.slots}
                    onChange={(e) => setSpecialtyForm({ ...specialtyForm, slots: Number(e.target.value) })}
                    min={1}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Horario</label>
                <input
                  type="text"
                  value={specialtyForm.schedule}
                  onChange={(e) => setSpecialtyForm({ ...specialtyForm, schedule: e.target.value })}
                  placeholder="Ej: Lunes a Viernes 8:00 AM - 12:00 PM"
                  required
                />
              </div>
              <div className="form-actions">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={specialtyForm.published}
                    onChange={(e) => setSpecialtyForm({ ...specialtyForm, published: e.target.checked })}
                  />
                  Publicar inmediatamente
                </label>
                <button type="submit" className="btn-primary">
                  {editingSpecialty ? "💾 Guardar Cambios" : "➕ Crear Especialidad"}
                </button>
              </div>
            </form>
          )}

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Icono</th>
                  <th>Título</th>
                  <th>Duración</th>
                  <th>Vacantes</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {specialties.map((s) => (
                  <tr key={s.id}>
                    <td>{s.icon}</td>
                    <td>{s.title}</td>
                    <td>{s.duration}</td>
                    <td>{s.enrolled}/{s.slots}</td>
                    <td>
                      <span className={`status-badge ${s.published ? "published" : "draft"}`}>
                        {s.published ? "✅ Publicado" : "📝 Borrador"}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button className="action-btn edit" onClick={() => startEditSpecialty(s)} title="Editar">✏️</button>
                      <button
                        className={`action-btn ${s.published ? "unpublish" : "publish"}`}
                        onClick={() => togglePublishSpecialty(s.id)}
                        title={s.published ? "Despublicar" : "Publicar"}
                      >
                        {s.published ? "🔽" : "🔼"}
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => { if (window.confirm("¿Eliminar esta especialidad?")) deleteSpecialty(s.id); }}
                        title="Eliminar"
                      >🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ACTIVITIES */}
      {activeTab === "activities" && (
        <div className="admin-section">
          <div className="section-toolbar">
            <h2>📅 Gestión de Actividades</h2>
            <button
              className="btn-primary"
              onClick={() => {
                setEditingActivity(null);
                setActivityForm(emptyActivity);
                setShowActivityForm(!showActivityForm);
              }}
            >
              {showActivityForm ? "✕ Cancelar" : "➕ Nueva Actividad"}
            </button>
          </div>

          {showActivityForm && (
            <form className="admin-form" onSubmit={handleActivitySubmit}>
              <h3>{editingActivity ? "✏️ Editar Actividad" : "➕ Nueva Actividad"}</h3>
              <div className="form-group">
                <label>Título</label>
                <input
                  type="text"
                  value={activityForm.title}
                  onChange={(e) => setActivityForm({ ...activityForm, title: e.target.value })}
                  required
                  placeholder="Nombre del evento o actividad"
                />
              </div>
              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={activityForm.description}
                  onChange={(e) => setActivityForm({ ...activityForm, description: e.target.value })}
                  rows={3}
                  required
                  placeholder="Detalles de la actividad..."
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Fecha</label>
                  <input
                    type="date"
                    value={activityForm.date}
                    onChange={(e) => setActivityForm({ ...activityForm, date: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Categoría</label>
                  <select
                    value={activityForm.category}
                    onChange={(e) => setActivityForm({ ...activityForm, category: e.target.value })}
                  >
                    <option value="Institucional">Institucional</option>
                    <option value="Académico">Académico</option>
                    <option value="Capacitación">Capacitación</option>
                  </select>
                </div>
              </div>
              <div className="form-actions">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={activityForm.published}
                    onChange={(e) => setActivityForm({ ...activityForm, published: e.target.checked })}
                  />
                  Publicar inmediatamente
                </label>
                <button type="submit" className="btn-primary">
                  {editingActivity ? "💾 Guardar Cambios" : "➕ Crear Actividad"}
                </button>
              </div>
            </form>
          )}

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Categoría</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((a) => (
                  <tr key={a.id}>
                    <td>{a.title}</td>
                    <td><span className="category-badge">{a.category}</span></td>
                    <td>{a.date}</td>
                    <td>
                      <span className={`status-badge ${a.published ? "published" : "draft"}`}>
                        {a.published ? "✅ Publicado" : "📝 Borrador"}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button className="action-btn edit" onClick={() => startEditActivity(a)} title="Editar">✏️</button>
                      <button
                        className={`action-btn ${a.published ? "unpublish" : "publish"}`}
                        onClick={() => togglePublishActivity(a.id)}
                        title={a.published ? "Despublicar" : "Publicar"}
                      >
                        {a.published ? "🔽" : "🔼"}
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => { if (window.confirm("¿Eliminar esta actividad?")) deleteActivity(a.id); }}
                        title="Eliminar"
                      >🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ENROLLMENTS */}
      {activeTab === "enrollments" && (
        <div className="admin-section">
          <div className="section-toolbar">
            <h2>📝 Gestión de Inscripciones</h2>
            <span className="toolbar-info">
              {pendingEnrollments > 0 && `⚠️ ${pendingEnrollments} pendiente(s) de aprobación`}
            </span>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Estudiante</th>
                  <th>DNI</th>
                  <th>Teléfono</th>
                  <th>Especialidad</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map((e) => (
                  <tr key={e.id} className={e.status === "pendiente" ? "highlight-row" : ""}>
                    <td>
                      <div>{e.studentName}</div>
                      <small className="text-muted">{e.email}</small>
                    </td>
                    <td>{e.dni}</td>
                    <td>{e.phone}</td>
                    <td>{e.specialtyName}</td>
                    <td>{e.date}</td>
                    <td>
                      <span className={`status-badge ${e.status}`}>
                        {e.status === "aprobado" && "✅ Aprobado"}
                        {e.status === "pendiente" && "⏳ Pendiente"}
                        {e.status === "rechazado" && "❌ Rechazado"}
                      </span>
                    </td>
                    <td className="actions-cell">
                      {e.status !== "aprobado" && (
                        <button
                          className="action-btn approve"
                          onClick={() => updateEnrollmentStatus(e.id, "aprobado")}
                          title="Aprobar"
                        >✅</button>
                      )}
                      {e.status !== "rechazado" && (
                        <button
                          className="action-btn reject"
                          onClick={() => updateEnrollmentStatus(e.id, "rechazado")}
                          title="Rechazar"
                        >❌</button>
                      )}
                      <button
                        className="action-btn delete"
                        onClick={() => { if (window.confirm("¿Eliminar esta inscripción?")) deleteEnrollment(e.id); }}
                        title="Eliminar"
                      >🗑️</button>
                    </td>
                  </tr>
                ))}
                {enrollments.length === 0 && (
                  <tr>
                    <td colSpan={7} className="empty-table">No hay inscripciones registradas</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

