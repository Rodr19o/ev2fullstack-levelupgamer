import { useEffect, useState } from "react";
import { getProducts, saveProducts } from "../utils/storage";

export default function Admin() {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    id: "",
    name: "",
    price: "",
    stock: "",
    categoryId: "perifericos",
    image: "",
    description: "",
  });

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function addProduct(e) {
    e.preventDefault();

    if (!form.id || !form.name || !form.price) {
      alert("Completa al menos ID, nombre y precio.");
      return;
    }

    const exists = products.find((p) => p.id === form.id);
    if (exists) {
      alert("Ese ID ya existe. Usa otro (ej: mouse2).");
      return;
    }

    const newProduct = {
      id: form.id.trim(),
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock || 0),
      categoryId: form.categoryId,
      image: form.image.trim(),
      description: form.description.trim(),
    };

    const updated = [newProduct, ...products];
    setProducts(updated);
    saveProducts(updated);

    setForm({
      id: "",
      name: "",
      price: "",
      stock: "",
      categoryId: "perifericos",
      image: "",
      description: "",
    });

    alert("Producto agregado ✅");
  }

  function deleteProduct(id) {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    saveProducts(updated);
  }

  return (
    <main className="container mt-4">
      <h1>Panel de Administración</h1>
      <p>Gestión de productos - LevelUpGamer (localStorage)</p>

      <div className="mt-4">
        <h4>Agregar producto</h4>

        <form className="row g-3" onSubmit={addProduct}>
          <div className="col-md-3">
            <label className="form-label">ID</label>
            <input
              type="text"
              className="form-control"
              name="id"
              value={form.id}
              onChange={handleChange}
              placeholder="ej: gpu1"
            />
          </div>

          <div className="col-md-5">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ej: Tarjeta Gráfica"
            />
          </div>

          <div className="col-md-2">
            <label className="form-label">Precio</label>
            <input
              type="number"
              className="form-control"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="0"
            />
          </div>

          <div className="col-md-2">
            <label className="form-label">Stock</label>
            <input
              type="number"
              className="form-control"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              placeholder="0"
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Categoría</label>
            <select
              className="form-select"
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
            >
              <option value="perifericos">Periféricos</option>
              <option value="audio">Audio</option>
              <option value="accesorios">Accesorios</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label">Imagen (opcional)</label>
            <input
              type="text"
              className="form-control"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="ej: gpu.jpg"
            />
          </div>

          <div className="col-md-12">
            <label className="form-label">Descripción</label>
            <textarea
              className="form-control"
              rows="3"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Descripción del producto..."
            />
          </div>

          <div className="col-12">
            <button className="btn btn-success">
              Guardar producto
            </button>
          </div>
        </form>

        <hr className="my-4" />

        <h4>Productos registrados</h4>

        {products.length === 0 ? (
          <p>No hay productos registrados.</p>
        ) : (
          <div className="table-responsive mt-3">
            <table className="table table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td>${p.price.toLocaleString("es-CL")}</td>
                    <td>{p.stock}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteProduct(p.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
