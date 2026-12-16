
function Inicio() {
  return (
    <section id="inicio" className="inicio-cherry">

      <div className="reproductor-musica">
        <iframe
          src="https://www.youtube.com/embed/PGCVhhUxnp8?start=53"
          title="Cherry Bloom Music"
          allow="autoplay; encrypted-media"
          loading="lazy"
        ></iframe>
      </div>

      <div className="inicio-cherry-contenido">

        <span className="inicio-etiqueta">
          ✧ CHERRY BLOOM COLLECTION ✧
        </span>

        <h2>La moda es una forma de expresión</h2>

        <p>
          Bienvenida a Cherry Bloom, un espacio donde la elegancia,
          la belleza y el estilo se unen para crear algo único.
        </p>

        <p>
          Descubre nuestra colección de prendas cuidadosamente
          seleccionadas para acompañarte en cada momento,
          resaltar tu personalidad y ayudarte a expresar
          quién eres a través de la moda.
        </p>

        <img
          src="/Imagenesropa/conjunto.jpg"
          alt="Colección Cherry Bloom"
        />

        <h3>Viste como eres, destaca como mereces</h3>

        <p>
          Creemos que cada mujer tiene un estilo propio.
          Por eso, en Cherry Bloom encontrarás inspiración,
          tendencias y prendas para crear looks que te hagan
          sentir auténtica, segura y especial.
        </p>

        <a href="#galeria" className="boton-cherry">
          Descubrir colección ✧
        </a>

        <p className="frase-cherry">
          CHERRY BLOOM | Elegancia en cada detalle.
        </p>

      </div>
    </section>
  );
}

export default Inicio;
