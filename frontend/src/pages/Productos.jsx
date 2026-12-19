
import { useEffect, useState } from "react";

const API = "https://cherry-bloom-backend.onrender.com/api/productos";

function fechaActual() {
  const hoy = new Date();
  return `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
}

function Productos() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("");
  const [precio, setPrecio] = useState("");
  const [fecha, setFecha] = useState(fechaActual());

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    cargarProductos();
  }, []);

  async function cargarProductos() {
    try {
      const respuesta = await fetch(API);
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudieron cargar los productos");
      }

      setProductos(datos);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  function limpiarFormulario() {
    setNombre("");
    setCategoria("");
    setPrecio("");
    setFecha(fechaActual());
    setIdEditar(null);
  }

  // REGISTRAR O ACTUALIZAR
  async function guardarProducto(e) {
    e.preventDefault();

    if (
      !nombre.trim() ||
      !categoria.trim() ||
      precio === "" ||
      Number(precio) <= 0 ||
      !fecha
    ) {
      setMensaje("Completa todos los campos correctamente.");
      return;
    }

    const producto = {
      nombre: nombre.trim(),
      categoria: categoria.trim(),
      precio: Number(precio),
      fecha_registro: fecha
    };

    try {
      const respuesta = await fetch(
        idEditar ? `${API}/${idEditar}` : API,
        {
          method: idEditar ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(producto)
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || datos.error || "Error al guardar");
      }

      setMensaje(
        idEditar
          ? "¡Producto actualizado correctamente!"
          : "¡Producto registrado correctamente!"
      );

      limpiarFormulario();
      await cargarProductos();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // PREPARAR EDICIÓN
  function editarProducto(producto) {
    setIdEditar(producto.id_producto);
    setNombre(producto.nombre);
    setCategoria(producto.categoria);
    setPrecio(producto.precio);
    setFecha(String(producto.fecha_registro).slice(0, 10));

    document.getElementById("productos-admin")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  // ELIMINAR
  async function eliminarProducto(id) {
    if (!window.confirm("¿Deseas eliminar este producto?")) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.mensaje ||
          datos.error ||
          "No se pudo eliminar. Comprueba si tiene ventas relacionadas."
        );
      }

      setMensaje("¡Producto eliminado correctamente!");

      if (idEditar === id) limpiarFormulario();

      await cargarProductos();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // BUSCAR
  function buscarProductos() {
    setFiltro(busqueda.trim().toLowerCase());
  }

  function mostrarTodos() {
    setBusqueda("");
    setFiltro("");
    cargarProductos();
  }

  const productosFiltrados = productos.filter((producto) => {
    const texto = filtro;

    return (
      String(producto.id_producto).includes(texto) ||
      String(producto.nombre).toLowerCase().includes(texto) ||
      String(producto.categoria).toLowerCase().includes(texto)
    );
  });

  return (
    <section id="productos-admin" className="productos-admin">
      <div className="productos-contenedor">

        <header className="productos-encabezado">
          <span>✧ CHERRY BLOOM · ADMINISTRACIÓN ✧</span>
          <h2>Gestión de Productos</h2>
          <p>Administra todas las prendas y artículos de nuestra colección.</p>
        </header>

        {/* FORMULARIO */}
        <div className="productos-tarjeta">
          <h3>{idEditar ? "✧ Editar producto" : "✧ Registrar producto"}</h3>

          <form onSubmit={guardarProducto}>
            <div className="productos-form-grid">

              <div className="productos-campo">
                <label>Nombre del producto</label>
                <input
                  type="text"
                  placeholder="Ej. Pantalón Y2K, vestido, falda..."
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>

              <div className="productos-campo">
                <label>Categoría</label>
                <input
                  type="text"
                  placeholder="Ej. Pantalones, vestidos, accesorios..."
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  required
                />
              </div>

              <div className="productos-campo">
                <label>Precio ($)</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Ej. 350.00"
                  value={precio}
                  onChange={(e) => setPrecio(e.target.value)}
                  required
                />
              </div>

              <div className="productos-campo">
                <label>Fecha de registro</label>
                <input
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="productos-botones">
              <button type="submit" className="productos-boton">
                {idEditar ? "✧ GUARDAR CAMBIOS" : "✧ REGISTRAR PRODUCTO"}
              </button>

              {idEditar && (
                <button
                  type="button"
                  className="productos-boton productos-cancelar"
                  onClick={limpiarFormulario}
                >
                  CANCELAR EDICIÓN
                </button>
              )}
            </div>
          </form>

          {mensaje && (
            <p className="productos-mensaje">{mensaje}</p>
          )}
        </div>

        {/* BUSCADOR */}
        <div className="productos-tarjeta">
          <h3>✧ Buscar productos</h3>

          <div className="productos-buscador">
            <input
              type="text"
              placeholder="Escribe nombre, categoría o número..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  buscarProductos();
                }
              }}
            />

            <button type="button" onClick={buscarProductos}>
              BUSCAR ✧
            </button>

            <button type="button" onClick={mostrarTodos}>
              VER TODOS
            </button>
          </div>
        </div>

        {/* TABLA */}
        <div className="productos-tarjeta">
          <h3>✧ Catálogo de productos</h3>

          <div className="productos-tabla-contenedor">
            <table className="productos-tabla">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {productosFiltrados.length > 0 ? (
                  productosFiltrados.map((producto) => (
                    <tr key={producto.id_producto}>
                      <td>{producto.id_producto}</td>
                      <td>{producto.nombre}</td>
                      <td>{producto.categoria}</td>
                      <td>${Number(producto.precio).toFixed(2)}</td>
                      <td>{String(producto.fecha_registro).slice(0, 10)}</td>
                      <td>
                        <div className="productos-acciones">
                          <button
                            type="button"
                            className="productos-accion editar"
                            onClick={() => editarProducto(producto)}
                          >
                            EDITAR
                          </button>

                          <button
                            type="button"
                            className="productos-accion eliminar"
                            onClick={() => eliminarProducto(producto.id_producto)}
                          >
                            ELIMINAR
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No se encontraron productos.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="productos-total">
            Total de productos: {productosFiltrados.length}
          </p>
        </div>

      </div>
    </section>
  );
}

export default Productos;
