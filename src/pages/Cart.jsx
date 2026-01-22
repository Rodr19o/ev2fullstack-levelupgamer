import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearCart, getCart, saveCart, getSession, getOrders, saveOrders } from "../utils/storage";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  function updateQty(id, qty) {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, qty: Math.max(1, qty) } : item
    );
    setCart(updated);
    saveCart(updated);
  }

  function removeItem(id) {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    saveCart(updated);
  }

  function checkout() {
    const session = getSession();
    if (!session) {
      alert("Debes iniciar sesión para finalizar la compra.");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      alert("El carrito está vacío.");
      return;
    }

    const newOrder = {
      id: Date.now(),
      user: session.username,
      items: cart,
      total,
      date: new Date().toLocaleString("es-CL"),
    };

    const orders = getOrders();
    saveOrders([newOrder, ...orders]);

    clearCart();
    setCart([]);

    alert("Compra realizada con éxito ✅");
    navigate("/");
  }

  return (
    <main className="container mt-4">
      <h1>Carrito</h1>

      {cart.length === 0 ? (
        <>
          <p>Tu carrito está vacío 🛒</p>
          <Link to="/products" className="btn btn-primary">
            Ir a productos
          </Link>
        </>
      ) : (
        <>
          <div className="table-responsive mt-3">
            <table className="table table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Subtotal</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>${Number(item.price).toLocaleString("es-CL")}</td>
                    <td style={{ maxWidth: 120 }}>
                      <input
                        type="number"
                        className="form-control"
                        value={item.qty}
                        min={1}
                        onChange={(e) => updateQty(item.id, Number(e.target.value))}
                      />
                    </td>
                    <td>${Number(item.price * item.qty).toLocaleString("es-CL")}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => removeItem(item.id)}>
                        Quitar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 className="mt-3">Total: ${Number(total).toLocaleString("es-CL")}</h4>

          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-success" onClick={checkout}>
              Finalizar compra
            </button>

            <button
              className="btn btn-outline-danger"
              onClick={() => {
                clearCart();
                setCart([]);
              }}
            >
              Vaciar carrito
            </button>
          </div>
        </>
      )}
    </main>
  );
}
