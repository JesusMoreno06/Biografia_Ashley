function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand" href="#inicio">
            Biografía
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#inicio">Inicio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#biografia">Biografía</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#logros">Logros</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#galeria">Galería</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contacto">Contacto</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <section id="inicio" className="py-5 bg-light text-center">
        <div className="container">
          <h1 className="display-5 fw-bold">Ashley Urueta Hernández</h1>
          <p className="lead">Conoce más sobre mí.</p>
          <img
            src="/ashley-1.jpeg"
            alt="Ashley Urueta Hernández"
            className="img-fluid rounded shadow mt-3 foto-principal"
          />
        </div>
      </section>

      <section id="biografia" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Biografía</h2>
          <p>
            Mi nombre es <strong>Ashley Urueta Hernández</strong>, tengo 22 años y vivo en
            Soledad. Nací en Barranquilla el 26 de diciembre del 2003.
          </p>
          <p>
            Actualmente estudio <strong>Ingeniería en Sistemas</strong> en la
            <strong> Universidad de la Costa</strong> y curso séptimo semestre.
          </p>
          <p>
            Estudié en el <strong>Liceo Miguel de Cervantes Saavedra de Soledad</strong> y me
            gradué en el año 2022. Ese mismo año realicé un
            <strong> técnico en asesoría comercial en el SENA</strong>.
          </p>
          <p>
            Me siento orgullosa del punto en el que estoy, porque siempre quise tener una buena
            carrera universitaria y gracias a Dios lo estoy consiguiendo.
          </p>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Línea de tiempo</h2>

          <ul className="list-group">
            <li className="list-group-item">
              <strong>2003:</strong> Nací el 26 de diciembre en Barranquilla.
            </li>
            <li className="list-group-item">
              <strong>Etapa escolar:</strong> Estudié en el Liceo Miguel de Cervantes Saavedra de Soledad.
            </li>
            <li className="list-group-item">
              <strong>2022:</strong> Me gradué del colegio.
            </li>
            <li className="list-group-item">
              <strong>2022:</strong> Realicé un técnico en asesoría comercial en el SENA.
            </li>
            <li className="list-group-item">
              <strong>Actualidad:</strong> Estudio Ingeniería en Sistemas en la Universidad de la Costa y curso séptimo semestre.
            </li>
          </ul>
        </div>
      </section>

      <section id="logros" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Logros</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">Carrera universitaria</h5>
                  <p className="card-text">
                    Uno de mis mayores logros ha sido avanzar en mi formación profesional en Ingeniería en Sistemas.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">Graduación</h5>
                  <p className="card-text">
                    Haber culminado mis estudios escolares y graduarme en el año 2022 fue muy importante para mí.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">Crecimiento personal</h5>
                  <p className="card-text">
                    Me siento orgullosa de estar construyendo el futuro que siempre soñé.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <h4 className="mb-3">Gustos personales</h4>
            <ul>
              <li>Escuchar música</li>
              <li>Leer un poco</li>
              <li>Pasar tiempo de calidad con mi familia</li>
              <li>Compartir con mis mascotas</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="galeria" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Galería</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <img
                src="/ashley-1.jpeg"
                alt="Ashley"
                className="img-fluid rounded border galeria-img"
              />
            </div>

            <div className="col-md-4">
              <img
                src="/ashley-2.jpeg"
                alt="Ashley"
                className="img-fluid rounded border galeria-img"
              />
            </div>

            <div className="col-md-4">
              <img
                src="/ashley-3.jpeg"
                alt="Ashley"
                className="img-fluid rounded border galeria-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Contacto</h2>
          <div className="card">
            <div className="card-body text-center">
              <p>Si estás interesado en conocer más acerca de mí, contáctame.</p>
              <p>
                <strong>Correo:</strong> ashleyuruetahernandez@gmail.com
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-primary text-white text-center py-3">
        <p className="mb-0">Página de biografía - Ashley Urueta Hernández</p>
      </footer>
    </>
  );
}

export default App;
