
function Galeria() {
  return (
    <>
      {/* SECCIÓN GALERÍA */}
      <section id="galeria" className="galeria">

        <div className="galeria-encabezado">
          <span>CHERRY BLOOM · FASHION COLLECTION</span>
          <h2>Nuestra Galería</h2>
          <p>
            Descubre nuestra colección y encuentra tu estilo
            favorito en Cherry Bloom.
          </p>
        </div>

        <div className="galeria-contenedor">
          <div className="galeria-grid">

            <div className="galeria-producto">
              <img src="/Imagenesropa/animal.avif" alt="Animal Print" />
              <h3>Animal Print</h3>
              <p>Moda</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/blu.webp" alt="Blusa Azul" />
              <h3>Blusa Azul</h3>
              <p>Blusas</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/blusa.webp" alt="Blusa Casual" />
              <h3>Blusa Casual</h3>
              <p>Blusas</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/blusa2.avif" alt="Blusa Moderna" />
              <h3>Blusa Moderna</h3>
              <p>Blusas</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/blusa3.avif" alt="Blusa Elegante" />
              <h3>Blusa Elegante</h3>
              <p>Blusas</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/cafe.avif" alt="Estilo Café" />
              <h3>Estilo Café</h3>
              <p>Moda</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/chamarra.avif" alt="Chamarra" />
              <h3>Chamarra</h3>
              <p>Chamarras</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/conjunto.jpg" alt="Conjunto" />
              <h3>Conjunto</h3>
              <p>Conjuntos</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/pan.webp" alt="Outfit Casual" />
              <h3>Outfit Casual</h3>
              <p>Moda</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/pan2.avif" alt="Outfit Moderno" />
              <h3>Outfit Moderno</h3>
              <p>Moda</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/pantalon.webp" alt="Pantalón" />
              <h3>Pantalón</h3>
              <p>Pantalones</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/ta.avif" alt="Look Especial" />
              <h3>Look Especial</h3>
              <p>Moda</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/tac.avif" alt="Tacones" />
              <h3>Tacones</h3>
              <p>Calzado</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/tacones.avif" alt="Tacones Elegantes" />
              <h3>Tacones Elegantes</h3>
              <p>Calzado</p>
            </div>

            <div className="galeria-producto">
              <img src="/Imagenesropa/vestido.webp" alt="Vestido Cherry" />
              <h3>Vestido Cherry</h3>
              <p>Vestidos</p>
            </div>

          </div>
        </div>

        <div className="galeria-final">
          <h3>CHERRY BLOOM</h3>
          <p>Florece con tu propio estilo.</p>
        </div>

      </section>


      {/* SECCIÓN MULTIMEDIA */}
      <section id="multimedia" className="multimedia">

        <div className="multimedia-encabezado">
          <span>CHERRY BLOOM · OUR WORLD</span>
          <h2>Multimedia</h2>
          <p>
            Descubre nuevas tendencias, outfits e inspiración
            para expresar tu propio estilo.
          </p>
          <div className="multimedia-linea"></div>
        </div>

        <div className="multimedia-videos">

          {/* VIDEO 1 */}
          <div className="multimedia-video">
            <iframe
              width="325"
              height="578"
              src="https://www.tiktok.com/player/v1/7707311104946343201?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
              title="Fav style - Dark feminine outfits"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          {/* VIDEO 2 */}
          <div className="multimedia-video">
            <iframe
              width="325"
              height="578"
              src="https://www.tiktok.com/player/v1/7681780599941631265?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
              title="Women style - Dark feminine"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          {/* VIDEO 3 */}
          <div className="multimedia-video">
            <iframe
              width="325"
              height="578"
              src="https://www.tiktok.com/player/v1/7686650119885786376?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
              title="Dark feminine elegance"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

        </div>

        <div className="multimedia-final">
          <span>CHERRY BLOOM</span>
          <p>Florece con tu propio estilo. ♡</p>
        </div>

      </section>
    </>
  );
}

export default Galeria;
