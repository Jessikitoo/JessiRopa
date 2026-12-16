import { getStore } from "@netlify/blobs";

const STORE_NAME = "cherry-bloom-admin";
const DATABASE_KEY = "datos";
const defaultDatabase = {
  productos: [],
  ventas: [],
  siguienteProducto: 1,
  siguienteVenta: 1
};

function response(statusCode, data) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(data)
  };
}

function getPath(event) {
  const pathname = new URL(
    event.rawUrl || event.path,
    "https://netlify.local"
  ).pathname;

  return pathname
    .replace(/^\/\.netlify\/functions\/api/, "")
    .replace(/^\/api/, "")
    .split("/")
    .filter(Boolean)
    .map(decodeURIComponent);
}

function getBody(event) {
  const body = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : event.body || "{}";

  try {
    return JSON.parse(body);
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }
}

async function getDatabase() {
  const store = getStore(STORE_NAME, { consistency: "strong" });
  return (await store.get(DATABASE_KEY, { type: "json" })) || {
    ...defaultDatabase
  };
}

async function saveDatabase(database) {
  const store = getStore(STORE_NAME, { consistency: "strong" });
  await store.setJSON(DATABASE_KEY, database);
}

function isValidProduct(product) {
  return (
    product &&
    typeof product === "object" &&
    typeof product.nombre === "string" &&
    product.nombre.trim() &&
    typeof product.categoria === "string" &&
    product.categoria.trim() &&
    Number.isFinite(Number(product.precio)) &&
    Number(product.precio) > 0 &&
    typeof product.fecha_registro === "string" &&
    product.fecha_registro
  );
}

function isValidSale(sale) {
  return (
    sale &&
    typeof sale === "object" &&
    Number.isInteger(Number(sale.id_producto)) &&
    Number(sale.id_producto) > 0 &&
    Number.isInteger(Number(sale.cantidad)) &&
    Number(sale.cantidad) > 0 &&
    typeof sale.cliente === "string" &&
    sale.cliente.trim() &&
    typeof sale.fecha_venta === "string" &&
    sale.fecha_venta
  );
}

function saleWithProduct(sale, productos) {
  const producto = productos.find(
    (item) => item.id_producto === sale.id_producto
  );

  if (!producto) return null;

  return {
    ...sale,
    nombre_producto: producto.nombre,
    precio: producto.precio
  };
}

async function handleRequest(event) {
  const [resource, rawId] = getPath(event);
  const method = event.httpMethod || "GET";

  if (resource === "salud" && method === "GET") {
    return response(200, { mensaje: "API funcionando correctamente" });
  }

  if (resource !== "productos" && resource !== "ventas") {
    return response(404, { mensaje: "Ruta no encontrada" });
  }

  const database = await getDatabase();
  const isProducts = resource === "productos";
  const records = isProducts ? database.productos : database.ventas;
  const id = rawId === undefined ? null : Number(rawId);
  const record = id === null
    ? null
    : records.find((item) =>
        isProducts ? item.id_producto === id : item.id_venta === id
      );

  if (rawId !== undefined && !record) {
    return response(404, {
      mensaje: isProducts ? "Producto no encontrado" : "Venta no encontrada"
    });
  }

  if (method === "GET") {
    if (isProducts) {
      if (record) return response(200, record);
      return response(
        200,
        records.slice().sort((a, b) => b.id_producto - a.id_producto)
      );
    }

    const sales = (record ? [record] : records)
      .map((sale) => saleWithProduct(sale, database.productos))
      .filter(Boolean)
      .sort((a, b) => b.id_venta - a.id_venta);
    return response(200, rawId === undefined ? sales : sales[0]);
  }

  if (method === "POST" && rawId === undefined) {
    const body = getBody(event);

    if (isProducts) {
      if (!isValidProduct(body)) {
        return response(400, { mensaje: "Verifica los datos del producto" });
      }

      const producto = {
        id_producto: database.siguienteProducto++,
        nombre: body.nombre.trim(),
        categoria: body.categoria.trim(),
        precio: Number(body.precio),
        fecha_registro: body.fecha_registro
      };
      database.productos.push(producto);
      await saveDatabase(database);
      return response(201, {
        mensaje: "Producto registrado correctamente",
        id_producto: producto.id_producto
      });
    }

    if (!isValidSale(body)) {
      return response(400, { mensaje: "Verifica los datos de la venta" });
    }
    if (!database.productos.some(
      (item) => item.id_producto === Number(body.id_producto)
    )) {
      return response(404, { mensaje: "Producto no encontrado" });
    }

    const venta = {
      id_venta: database.siguienteVenta++,
      id_producto: Number(body.id_producto),
      cantidad: Number(body.cantidad),
      cliente: body.cliente.trim(),
      fecha_venta: body.fecha_venta
    };
    database.ventas.push(venta);
    await saveDatabase(database);
    return response(201, {
      mensaje: "Venta registrada correctamente",
      id_venta: venta.id_venta
    });
  }

  if (method === "PUT" && record) {
    const body = getBody(event);

    if (isProducts) {
      if (!isValidProduct(body)) {
        return response(400, { mensaje: "Verifica los datos del producto" });
      }
      Object.assign(record, {
        nombre: body.nombre.trim(),
        categoria: body.categoria.trim(),
        precio: Number(body.precio),
        fecha_registro: body.fecha_registro
      });
    } else {
      if (!isValidSale(body)) {
        return response(400, { mensaje: "Verifica los datos de la venta" });
      }
      if (!database.productos.some(
        (item) => item.id_producto === Number(body.id_producto)
      )) {
        return response(404, { mensaje: "Producto no encontrado" });
      }
      Object.assign(record, {
        id_producto: Number(body.id_producto),
        cantidad: Number(body.cantidad),
        cliente: body.cliente.trim(),
        fecha_venta: body.fecha_venta
      });
    }

    await saveDatabase(database);
    return response(200, {
      mensaje: isProducts
        ? "Producto actualizado correctamente"
        : "Venta actualizada correctamente"
    });
  }

  if (method === "DELETE" && record) {
    if (
      isProducts &&
      database.ventas.some((venta) => venta.id_producto === record.id_producto)
    ) {
      return response(409, {
        mensaje: "No se puede eliminar un producto con ventas relacionadas"
      });
    }

    const index = records.indexOf(record);
    records.splice(index, 1);
    await saveDatabase(database);
    return response(200, {
      mensaje: isProducts
        ? "Producto eliminado correctamente"
        : "Venta eliminada correctamente"
    });
  }

  return response(405, { mensaje: "Método no permitido" });
}

export const handler = async (event) => {
  try {
    return await handleRequest(event);
  } catch (error) {
    console.error("Error en la API de administración:", error);
    return response(500, { mensaje: "Error interno al procesar la solicitud" });
  }
};
