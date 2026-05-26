import React, { useState } from "react";
import "./styles/App.css";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Statement from "./components/Statement";
import Servicios from "./components/Servicios";
import Como from "./components/Como";
import Nosotros from "./components/Nosotros";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import ModalPresupuesto from "./components/ModalPresupuesto";

const App: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="page">
      <Nav />
      <Hero onPresupuesto={() => setModalOpen(true)} />
      <Statement />
      <Servicios />
      <Como />
      <Nosotros />
      <Contacto />
      <Footer />
      {modalOpen && <ModalPresupuesto onClose={() => setModalOpen(false)} />}
    </div>
  );
};

export default App;
