import { useState } from 'react'
import './App.css'
import CocktailList from './CocktailList'
import './CocktailList.css'

type Section = 'inicio' | 'acerca' | 'cocteles'

/* ---------- Secciones de la página ---------- */

function Header({ activeSection, onNavigate }: { activeSection: Section; onNavigate: (section: Section) => void }) {
  return (
    <header className="site-header">
      <div className="brand">
        <div className="brand-logo">UMG</div>
        <div>
          <p className="brand-title">Universidad Mariano Gálvez</p>
          <p className="brand-subtitle">Facultad de Ingeniería · Ingeniería en Sistemas</p>
        </div>
      </div>

      <nav className="main-nav">
        <button
          className={`nav-link${activeSection === 'inicio' ? ' active' : ''}`}
          onClick={() => onNavigate('inicio')}
        >
          Inicio
        </button>
        <button
          className={`nav-link${activeSection === 'acerca' ? ' active' : ''}`}
          onClick={() => onNavigate('acerca')}
        >
          Acerca de la carrera
        </button>
        <button
          className={`nav-link${activeSection === 'cocteles' ? ' active' : ''}`}
          onClick={() => onNavigate('cocteles')}
        >
          Cócteles
        </button>
      </nav>
    </header>
  )
}

function HeroSection() {
  return (
    <div className="section section-hero">
      <div className="hero-card">
        <div className="hero-badge">Proyecto React + TypeScript</div>
        <h1 className="hero-title">
          Presentación de la carrera de <span>Ingeniería en Sistemas</span>
        </h1>
        <p className="hero-text">
          Sitio informativo diseñado como práctica de desarrollo web moderno,
          utilizando tecnologías actuales del ecosistema JavaScript.
        </p>

        <div className="hero-grid">
          <div className="hero-profile">
            <h2>Datos del estudiante</h2>
            <ul>
              <li>
                <span>Nombre:</span> Paolo Alexander Marroquín de la Cruz
              </li>
              <li>
                <span>Carné:</span> 1790-22-8967
              </li>
              <li>
                <span>Curso:</span> Desarrollo Web / React + TypeScript
              </li>
              <li>
                <span>Universidad:</span> Universidad Mariano Gálvez de Guatemala
              </li>
            </ul>
          </div>

          <div className="UMG-logo">
            <div className="hero-logo-circle">UMG</div>
            <p>Centro Universitario · Chiquimulilla, Santa Rosa</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function AboutSection() {
  return (
    <div className="section">
      <div className="section-header">
        <h2>Acerca de la carrera</h2>
        <p>
          La carrera de <strong>Ingeniería en Sistemas</strong> forma profesionales capaces
          de analizar, diseñar, implementar y administrar soluciones tecnológicas que
          aporten valor a las organizaciones.
        </p>
      </div>

      <div className="card-grid">
        <article className="info-card">
          <h3>Perfil del egresado</h3>
          <p>
            El profesional en Ingeniería en Sistemas posee una sólida base en ciencias de
            la computación, habilidades analíticas y capacidad para liderar proyectos de
            tecnología de información.
          </p>
          <ul>
            <li>Diseño y desarrollo de software</li>
            <li>Gestión de bases de datos</li>
            <li>Administración de infraestructuras de red</li>
            <li>Aplicación de buenas prácticas y estándares</li>
          </ul>
        </article>

        <article className="info-card">
          <h3>Áreas de formación</h3>
          <ul className="pill-list">
            <li>Desarrollo Web y Móvil</li>
            <li>Arquitectura de Software</li>
            <li>Redes y Telecomunicaciones</li>
            <li>Seguridad Informática</li>
            <li>Servicios en la Nube</li>
            <li>Gestión de Proyectos TI</li>
          </ul>
        </article>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>
        &copy; {new Date().getFullYear()} Universidad Mariano Gálvez · Ingeniería en Sistemas.
        Sitio de práctica desarrollado con React + TypeScript.
      </p>
    </footer>
  )
}

/* ---------- Componente principal ---------- */

function App() {
  const [activeSection, setActiveSection] = useState<Section>('inicio')
  const [currentPage, setCurrentPage] = useState<number>(1)

  return (
    <div className="app">
      <Header activeSection={activeSection} onNavigate={setActiveSection} />
      <main className="site-main">
        {activeSection === 'inicio' && <HeroSection />}
        {activeSection === 'acerca' && <AboutSection />}
        {activeSection === 'cocteles' && <CocktailList currentPage={currentPage} onPageChange={setCurrentPage} />}
      </main>
      <Footer />
    </div>
  )
}

export default App
