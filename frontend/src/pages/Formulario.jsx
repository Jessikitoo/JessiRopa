
function Contacto() {

  const enviarFormulario = async (e) => {
    e.preventDefault();

    const formulario = e.currentTarget;
    const boton = formulario.querySelector("button");
    const estado = formulario.querySelector(".contacto-estado");

    boton.disabled = true;
    boton.textContent = "ENVIANDO...";
    estado.textContent = "";

    try {
      const respuesta = await fetch(
        "https://formspree.io/f/xeaelrjy",
        {
          method: "POST",
          body: new FormData(formulario),
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (respuesta.ok) {
        formulario.reset();
        estado.textContent = "¡Tu mensaje se envió correctamente! ♡";
      } else {
        estado.textContent = "No se pudo enviar tu mensaje. Intenta nuevamente.";
      }

    } catch (error) {
      estado.textContent = "Ocurrió un error al enviar el mensaje.";
    } finally {
      boton.disabled = false;
      boton.textContent = "ENVIAR MENSAJE ✧";
    }
  };

  return (
    <>
      {/* SECCIÓN DE CONTACTO */}

      <section id="contacto" className="contacto">

        <div className="contacto-encabezado">
          <span>CHERRY BLOOM · GET IN TOUCH</span>
          <h2>Contáctanos</h2>

          <p>
            Nos encantaría saber de ti.
            Escríbenos y estaremos felices de atenderte.
          </p>

          <div className="contacto-linea"></div>
        </div>

        <div className="contacto-contenedor">

          <div className="contacto-informacion">
            <span className="contacto-decoracion">✧</span>

            <h3>Hablemos de moda y estilo</h3>

            <p>
              En Cherry Bloom tu opinión es importante.
              Si tienes alguna duda, comentario o sugerencia,
              completa nuestro formulario.
            </p>

            <div className="contacto-frase">
              <span>CHERRY BLOOM</span>
              <p>Florece con tu propio estilo.</p>
            </div>
          </div>

          <form
            action="https://formspree.io/f/xeaelrjy"
            method="POST"
            className="contacto-formulario"
            onSubmit={enviarFormulario}
          >

            <div className="campo-contacto">
              <label>Nombre completo</label>
              <input
                type="text"
                name="nombre"
                placeholder="Escribe tu nombre"
                required
              />
            </div>

            <div className="campo-contacto">
              <label>Correo electrónico</label>
              <input
                type="email"
                name="email"
                placeholder="Escribe tu correo"
                required
              />
            </div>

            <div className="campo-contacto">
              <label>Mensaje</label>
              <textarea
                name="mensaje"
                placeholder="Escribe tu mensaje..."
                rows="5"
                required
              />
            </div>

            <button type="submit">
              ENVIAR MENSAJE ✧
            </button>

            <p className="contacto-estado" aria-live="polite"></p>

          </form>

        </div>

      </section>


      {/* PIE DE PÁGINA */}

      <footer className="footer">

        <div className="footer-contenido">

          <div className="footer-marca">
            <h2>CHERRY BLOOM</h2>
            <span>FASHION · STYLE · ELEGANCE</span>

            <p>
              La moda es una forma de expresar quién eres.
              Encuentra tu esencia y crea tu propio estilo.
            </p>
          </div>

          <div className="footer-enlaces">
            <h3>EXPLORA</h3>

            <a href="#inicio">Inicio</a>
            <a href="#galeria">Galería</a>
            <a href="#multimedia">Multimedia</a>
            <a href="#casos">Casos de Éxito</a>
            <a href="#ubicacion">Ubicación</a>
            <a href="#contacto">Contacto</a>
          </div>

          <div className="footer-redes">
            <h3>SÍGUENOS</h3>

            <p>
              Descubre nuestras novedades y colecciones.
            </p>

            <div className="redes-iconos">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram ↗
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook ↗
              </a>

              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok ↗
              </a>

              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pinterest ↗
              </a>

            </div>
          </div>

        </div>

        <div className="footer-linea"></div>

        <div className="footer-inferior">
          <p>
            © 2026 CHERRY BLOOM · TODOS LOS DERECHOS RESERVADOS
          </p>

          <p>
            Diseñado y elaborado por
            <strong> Jessica Juan Ramírez ♡</strong>
          </p>
        </div>

      </footer>

    </>
  );
}

export default Contacto;
