import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useCMS } from "../context/CMSContext";
import "./Inscripcion.css";

export default function Inscripcion() {
  const { specialties, addEnrollment } = useCMS();
  const location = useLocation();
  const publishedSpecialties = specialties.filter((s) => s.published);

  const [form, setForm] = useState({
    studentName: "",
    dni: "",
    phone: "",
    email: "",
    specialtyId: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (location.state?.specialtyId) {
      setForm((prev) => ({
        ...prev,
        specialtyId: String(location.state.specialtyId),
      }));
    }
  }, [location.state]);

  const validate = () => {
    const errs = {};
    if (!form.studentName.trim()) errs.studentName = "Nombre requerido";
    if (!/^\d{8}$/.test(form.dni)) errs.dni = "DNI debe tener 8 dígitos";
    if (!/^\d{9}$/.test(form.phone)) errs.phone = "Teléfono debe tener 9 dígitos";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Email inválido";
    if (!form.specialtyId) errs.specialtyId = "Selecciona una especialidad";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const selectedSpecialty = specialties.find(
      (s) => s.id === Number(form.specialtyId)
    );

    addEnrollment({
      ...form,
      specialtyId: Number(form.specialtyId),
      specialtyName: selectedSpecialty?.title || "",
    });

    setSubmitted(true);
    setForm({ studentName: "", dni: "", phone: "", email: "", specialtyId: "" });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div className="page-container">
        <div className="success-card">
          <span className="success-icon">🎉</span>
          <h2>¡Inscripción Enviada!</h2>
          <p>
            Tu solicitud de inscripción ha sido recibida correctamente. Pronto
            nos comunicaremos contigo para confirmar tu matrícula.
          </p>
          <button className="btn-primary" onClick={() => setSubmitted(false)}>
            📝 Nueva Inscripción
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          <span className="gradient-text">📝 Formulario de Inscripción</span>
        </h1>
        <p className="page-subtitle">
          Completa tus datos para inscribirte en la especialidad de tu
          preferencia. Te contactaremos pronto.
        </p>
      </div>

      <form className="enrollment-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>👤 Nombre Completo</label>
          <input
            type="text"
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            placeholder="Ej: María García López"
            className={errors.studentName ? "error" : ""}
          />
          {errors.studentName && <span className="error-text">{errors.studentName}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>🪪 DNI</label>
            <input
              type="text"
              name="dni"
              value={form.dni}
              onChange={handleChange}
              placeholder="12345678"
              maxLength={8}
              className={errors.dni ? "error" : ""}
            />
            {errors.dni && <span className="error-text">{errors.dni}</span>}
          </div>
          <div className="form-group">
            <label>📱 Teléfono</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="987654321"
              maxLength={9}
              className={errors.phone ? "error" : ""}
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>✉️ Correo Electrónico</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="correo@ejemplo.com"
            className={errors.email ? "error" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>🎓 Especialidad</label>
          <select
            name="specialtyId"
            value={form.specialtyId}
            onChange={handleChange}
            className={errors.specialtyId ? "error" : ""}
          >
            <option value="">— Selecciona una especialidad —</option>
            {publishedSpecialties.map((s) => (
              <option key={s.id} value={s.id}>
                {s.icon} {s.title} ({s.enrolled}/{s.slots} inscritos)
              </option>
            ))}
          </select>
          {errors.specialtyId && <span className="error-text">{errors.specialtyId}</span>}
        </div>

        <button type="submit" className="btn-primary btn-lg submit-btn">
          ✨ Enviar Inscripción
        </button>
      </form>
    </div>
  );
}

