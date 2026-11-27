import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow"></div>
      <div className="footer-container">
        <div className="footer-section">
          <h3>🎯 CETPRO Portal</h3>
          <p>Centro de Educación Técnico-Productiva</p>
          <p>Formando profesionales técnicos para el futuro.</p>
        </div>
        <div className="footer-section">
          <h3>📍 Contacto</h3>
          <p>📞 (01) 234-5678</p>
          <p>✉️ info@cetpro.edu.pe</p>
          <p>📌 Av. Principal 123, Lima</p>
        </div>
        <div className="footer-section">
          <h3>⏰ Horarios</h3>
          <p>Lunes a Viernes</p>
          <p>7:00 AM - 9:00 PM</p>
          <p>Sábados: 8:00 AM - 1:00 PM</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2027 CETPRO Portal — Todos los derechos reservados</p>
      </div>
    </footer>
  );
}

