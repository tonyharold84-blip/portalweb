import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CMSProvider } from "./context/CMSContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Especialidades from "./pages/Especialidades";
import Actividades from "./pages/Actividades";
import Inscripcion from "./pages/Inscripcion";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import "./App.css";

function App() {
  return (
    <CMSProvider>
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/especialidades" element={<Especialidades />} />
            <Route path="/actividades" element={<Actividades />} />
            <Route path="/inscripcion" element={<Inscripcion />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </CMSProvider>
  );
}

export default App;
