import { useParams, Link } from "react-router-dom";
import { getProducts, getCart, saveCart } from "../utils/storage";

export default function ProductDetail() {
  const { id } = useParams();

  const products = getProducts();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <main className="container mt-4">
        <h2>Producto no encontrado 😥</h2>
        <Link to="/products" className="btn btn-primary mt-3">
          Volver a productos
        </Link>
      </main>
    );
  }

  const addToCart = () => {
    const cart = getCart();

    const exists = cart.find((item) => item.id === product.id);

    let updatedCart = [];

    if (exists) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, qty: 1 }];
    }

    saveCart(updatedCart);
    alert("Producto agregado al carrito 🛒");
  };

  return (
    <main className="container mt-4">
      <h1>{product.name}</h1>

      <div className="row mt-4">
        <div className="col-md-6">
          {product.image ? (
            <img
              src={require(`../assets/img/${product.image}`)}
              alt={product.name}
              className="img-fluid rounded shadow"
            />
          ) : (
            <p>No hay imagen disponible</p>
          )}
        </div>

        <div className="col-md-6">
          <h3>${Number(product.price).toLocaleString("es-CL")}</h3>
          <p>{product.description}</p>
          <p>
            <b>Stock:</b> {product.stock}
          </p>

          <button className="btn btn-success me-2" onClick={addToCart}>
            Agregar al carrito
          </button>

          <Link to="/products" className="btn btn-secondary">
            Volver
          </Link>
        </div>
      </div>
    </main>
  );
}

