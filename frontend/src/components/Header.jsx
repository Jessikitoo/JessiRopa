
function Header() {
  return (
    <header className="header-cherry">

      <div className="header-superior">
        <h1>CHERRY BLOOM</h1>

        <img
          src="/Imagenesropa/logo.png"
          alt="Logo Cherry Bloom"
          className="logo-cherry-plata"
        />
      </div>

      <nav>
        <a href="#inicio">Inicio</a>
        <a href="#nosotros">Nosotros</a>
        <a href="#mision">Misión y Visión</a>
        <a href="#servicios">Servicios</a>
        <a href="#clientes">Clientes</a>
        <a href="#galeria">Galería</a>
        <a href="#casos">Casos de éxito</a>
        <a href="#contacto">Contacto</a>

        {/* MENÚ ADMINISTRACIÓN */}
<div className="menu-desplegable">

  <button
    type="button"
    className="admin-boton"
  >
    Administración ▾
  </button>
<div className="submenu-cherry">
  <a href="#productos-admin">
    Productos
  </a>

  <a href="#ventas">
    Ventas
  </a>
</div>

</div>
      </nav>
    </header>
  );
}

export default Header;
