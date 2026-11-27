import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCMS } from "../context/CMSContext";
import "./Login.css";

export default function Login() {
  const { login } = useCMS();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(password)) {
      navigate("/admin");
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-icon">🔐</div>
        <h2>Panel de Administración</h2>
        <p>Ingresa la contraseña para acceder al CMS</p>
        <div className="form-group">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            className={error ? "error shake" : ""}
            autoFocus
          />
        </div>
        {error && (
          <div className="login-error">❌ Contraseña incorrecta</div>
        )}
        <button type="submit" className="btn-primary btn-lg" style={{ width: "100%" }}>
          🚀 Ingresar
        </button>
        <p className="login-hint">💡 Contraseña por defecto: <code>cetpro2027</code></p>
      </form>
    </div>
  );
}

