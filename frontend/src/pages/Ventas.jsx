
import { useEffect, useState } from "react";

const API = "https://cherry-bloom-backend.onrender.com/api";

function fechaActual() {
  const hoy = new Date();
  return `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
}

function Ventas() {
  const [ventas, setVentas] = useState([]);
  const [productos, setProductos] = useState([]);

  const [idProducto, setIdProducto] = useState("");
  const [cliente, setCliente] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [fechaVenta, setFechaVenta] = useState(fechaActual());

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    cargarProductos();
    cargarVentas();
  }, []);

  async function cargarProductos() {
    try {
      const respuesta = await fetch(`${API}/productos`);
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "Error al cargar productos");
      }

      setProductos(datos);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  async function cargarVentas() {
    try {
      const respuesta = await fetch(`${API}/ventas`);
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "Error al cargar ventas");
      }

      setVentas(datos);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  function limpiarFormulario() {
    setIdProducto("");
    setCliente("");
    setCantidad(1);
    setFechaVenta(fechaActual());
    setIdEditar(null);
  }

  // REGISTRAR O ACTUALIZAR
  async function guardarVenta(e) {
    e.preventDefault();

    if (!idProducto || !cliente.trim() || Number(cantidad) < 1 || !fechaVenta) {
      setMensaje("Completa todos los campos correctamente.");
      return;
    }

    const venta = {
      id_producto: Number(idProducto),
      cliente: cliente.trim(),
      cantidad: Number(cantidad),
      fecha_venta: fechaVenta
    };

    try {
      const respuesta = await fetch(
        idEditar ? `${API}/ventas/${idEditar}` : `${API}/ventas`,
        {
          method: idEditar ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(venta)
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || datos.error || "Error al guardar venta");
      }

      setMensaje(
        idEditar
          ? "¡Venta actualizada correctamente!"
          : "¡Venta registrada correctamente!"
      );

      limpiarFormulario();
      await cargarVentas();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // PREPARAR EDICIÓN
  function editarVenta(venta) {
    setIdEditar(venta.id_venta);
    setIdProducto(String(venta.id_producto));
    setCliente(venta.cliente);
    setCantidad(venta.cantidad);
    setFechaVenta(String(venta.fecha_venta).slice(0, 10));

    document.getElementById("ventas")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  // ELIMINAR
  async function eliminarVenta(id) {
    if (!window.confirm("¿Deseas eliminar esta venta?")) return;

    try {
      const respuesta = await fetch(`${API}/ventas/${id}`, {
        method: "DELETE"
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || datos.error || "Error al eliminar");
      }

      setMensaje("¡Venta eliminada correctamente!");

      if (idEditar === id) limpiarFormulario();

      await cargarVentas();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  // BUSCAR
  function buscarVentas() {
    setFiltro(busqueda.trim().toLowerCase());
  }

  function mostrarTodas() {
    setBusqueda("");
    setFiltro("");
    cargarVentas();
  }

  const ventasFiltradas = ventas.filter((venta) => {
    const texto = filtro;

    return (
      String(venta.id_venta).includes(texto) ||
      String(venta.cliente).toLowerCase().includes(texto) ||
      String(venta.nombre_producto || "").toLowerCase().includes(texto)
    );
  });

  return (
    <section id="ventas" className="ventas-admin">
      <div className="ventas-contenedor">

        <header className="ventas-encabezado">
          <span>✧ CHERRY BLOOM · ADMINISTRACIÓN ✧</span>
          <h2>Gestión de Ventas</h2>
          <p>Registra y administra las compras de tus clientes.</p>
        </header>

        {/* FORMULARIO */}
        <div className="ventas-tarjeta">
          <h3>{idEditar ? "✧ Editar venta" : "✧ Registrar venta"}</h3>

          <form onSubmit={guardarVenta}>
            <div className="ventas-form-grid">

              <div className="ventas-campo">
                <label>Seleccionar producto</label>

                <select
                  value={idProducto}
                  onChange={(e) => setIdProducto(e.target.value)}
                  required
                >
                  <option value="">Selecciona un producto</option>

                  {productos.map((producto) => (
                    <option
                      key={producto.id_producto}
                      value={producto.id_producto}
                    >
                      {producto.nombre} - ${producto.precio}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ventas-campo">
                <label>Nombre del cliente</label>
                <input
                  type="text"
                  placeholder="Nombre del cliente"
                  value={cliente}
                  onChange={(e) => setCliente(e.target.value)}
                  required
                />
              </div>

              <div className="ventas-campo">
                <label>Cantidad</label>
                <input
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={(e) => setCantidad(e.target.value)}
                  required
                />
              </div>

              <div className="ventas-campo">
                <label>Fecha de venta</label>
                <input
                  type="date"
                  value={fechaVenta}
                  onChange={(e) => setFechaVenta(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="ventas-botones">
              <button type="submit" className="ventas-boton">
                {idEditar ? "✧ GUARDAR CAMBIOS" : "✧ REGISTRAR VENTA"}
              </button>

              {idEditar && (
                <button
                  type="button"
                  className="ventas-boton ventas-cancelar"
                  onClick={limpiarFormulario}
                >
                  CANCELAR EDICIÓN
                </button>
              )}
            </div>
          </form>

          {mensaje && <p className="ventas-mensaje">{mensaje}</p>}

          {productos.length === 0 && (
            <p className="ventas-mensaje">
              Primero registra productos para poder asociarlos a una venta.
            </p>
          )}
        </div>

        {/* BUSCADOR */}
        <div className="ventas-tarjeta">
          <h3>✧ Buscar ventas</h3>

          <div className="ventas-buscador">
            <input
              type="text"
              placeholder="Buscar por número, cliente o producto..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  buscarVentas();
                }
              }}
            />

            <button type="button" onClick={buscarVentas}>
              BUSCAR ✧
            </button>

            <button type="button" onClick={mostrarTodas}>
              VER TODAS
            </button>
          </div>
        </div>

        {/* HISTORIAL */}
        <div className="ventas-tarjeta">
          <h3>✧ Historial de ventas</h3>

          <div className="ventas-tabla-contenedor">
            <table className="ventas-tabla">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Producto</th>
                  <th>Cliente</th>
                  <th>Cantidad</th>
                  <th>Fecha</th>
                  <th>Precio total</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {ventasFiltradas.length > 0 ? (
                  ventasFiltradas.map((venta) => (
                    <tr key={venta.id_venta}>
                      <td>{venta.id_venta}</td>
                      <td>{venta.nombre_producto}</td>
                      <td>{venta.cliente}</td>
                      <td>{venta.cantidad}</td>
                      <td>{String(venta.fecha_venta).slice(0, 10)}</td>
                      <td>
                        ${(
                          Number(venta.precio) * Number(venta.cantidad)
                        ).toFixed(2)}
                      </td>
                      <td>
                        <div className="ventas-acciones">
                          <button
                            type="button"
                            className="ventas-accion editar"
                            onClick={() => editarVenta(venta)}
                          >
                            EDITAR
                          </button>

                          <button
                            type="button"
                            className="ventas-accion eliminar"
                            onClick={() => eliminarVenta(venta.id_venta)}
                          >
                            ELIMINAR
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">No se encontraron ventas.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="ventas-total">
            Total de ventas: {ventasFiltradas.length}
          </p>
        </div>

      </div>
    </section>
  );
}

export default Ventas;
