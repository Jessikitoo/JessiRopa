
function CasosdeExito() {
  const resenas = [
    {
      nombre: "Valeria M.",
      inicial: "V",
      fecha: "Cliente de Cherry Bloom",
      estrellas: "★★★★★",
      comentario: "Me encantó mi compra, la ropa es preciosa y llegó en excelentes condiciones. Definitivamente volvería a comprar."
    },
    {
      nombre: "Camila R.",
      inicial: "C",
      fecha: "Cliente de Cherry Bloom",
      estrellas: "★★★★★",
      comentario: "Encontré prendas hermosas y diferentes. Me gustó mucho la calidad y el estilo de la colección."
    },
    {
      nombre: "Fernanda L.",
      inicial: "F",
      fecha: "Cliente de Cherry Bloom",
      estrellas: "★★★★★",
      comentario: "La atención fue excelente y mi pedido llegó justo como lo esperaba. Estoy enamorada de mi outfit."
    },
    {
      nombre: "Andrea S.",
      inicial: "A",
      fecha: "Cliente de Cherry Bloom",
      estrellas: "★★★★★",
      comentario: "Me encanta que tengan ropa moderna y opciones para diferentes estilos. Sin duda es una de mis tiendas favoritas."
    },
    {
      nombre: "Mariana G.",
      inicial: "M",
      fecha: "Cliente de Cherry Bloom",
      estrellas: "★★★★★",
      comentario: "Una experiencia de compra muy bonita. Las prendas son increíbles y tienen diseños que hacen la diferencia."
    }
  ];

  return (
    <>
      {/* CASOS DE ÉXITO */}
      <section id="casos" className="casos-exito">

        <div className="casos-encabezado">
          <span>CHERRY BLOOM · TESTIMONIOS</span>
          <h2>Casos de Éxito</h2>
          <p>
            Cada experiencia cuenta una historia.
            Conoce las opiniones de quienes han elegido
            Cherry Bloom para expresar su propio estilo.
          </p>
          <div className="casos-linea"></div>
        </div>

        <div className="resenas-grid">
          {resenas.map((resena, index) => (
            <article className="resena-card" key={index}>

              <div className="resena-superior">
                <span className="resena-inicial">
                  {resena.inicial}
                </span>
                <span className="resena-estrellas">
                  {resena.estrellas}
                </span>
              </div>

              <p className="resena-comentario">
                “{resena.comentario}”
              </p>

              <div className="resena-cliente">
                <h3>{resena.nombre}</h3>
                <span>{resena.fecha}</span>
              </div>

              <div className="resena-numero">
                0{index + 1}
              </div>

            </article>
          ))}
        </div>

        <div className="casos-final">
          <span>THANK YOU FOR CHOOSING US</span>
          <h3>CHERRY BLOOM</h3>
          <p>Tu estilo, tu esencia, tu historia. ♡</p>
        </div>

      </section>


      {/* UBICACIÓN */}
      <section id="ubicacion" className="ubicacion">

        <div className="ubicacion-encabezado">
          <span>CHERRY BLOOM · FIND US</span>
          <h2>Nuestra Ubicación</h2>
          <p>
            Encuéntranos y descubre el mundo de Cherry Bloom.
            ¡Nos encantará recibirte!
          </p>
          <div className="ubicacion-linea"></div>
        </div>

        <div className="ubicacion-contenedor">

          <div className="ubicacion-informacion">
            <span className="ubicacion-decoracion">✧</span>

            <h3>Visítanos</h3>

            <p>
              Queremos compartir contigo nuestra pasión
              por la moda, las tendencias y el estilo.
            </p>

            <div className="ubicacion-detalle">
              <span>✧ UBICACIÓN</span>
              <p>180º SHOP</p>
              <p>Ciudad de México, México.</p>
            </div>

            <a
              href="https://maps.app.goo.gl/1GsXa9ovRVG5f98G8"
              target="_blank"
              rel="noopener noreferrer"
              className="ubicacion-boton"
            >
              CÓMO LLEGAR ↗
            </a>
          </div>

          <div className="ubicacion-mapa">
            <iframe
              src="https://www.google.com/maps?q=19.4196926,-99.1605087&z=16&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Cherry Bloom"
            ></iframe>
          </div>

        </div>

        <div className="ubicacion-final">
          <span>CHERRY BLOOM</span>
          <p>Florece con tu propio estilo. ♡</p>
        </div>

      </section>
    </>
  );
}

export default CasosdeExito;
