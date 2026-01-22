import { Link } from "react-router-dom";
import { images } from "../data/images";

export default function Home() {
  const featured = [
    {
      id: "mouse",
      name: "Mouse Gamer RGB",
      price: 19990,
      image: "mouse.jpg",
    },
    {
      id: "teclado",
      name: "Teclado Mecánico",
      price: 39990,
      image: "teclado.jpg",
    },
    {
      id: "audifonos",
      name: "Audífonos Gamer",
      price: 29990,
      image: "audifonos.jpg",
    },
  ];

  return (
    <main className="container mt-4">
      <h1 className="mb-3">LevelUpGamer</h1>
      <p>Bienvenido a tu tienda gamer de confianza 🔥</p>

      <h3 className="mt-5">Productos destacados</h3>

      <div className="row mt-3">
        {featured.map((p) => (
          <div key={p.id} className="col-md-4 mb-4">
            <Link
              to={`/product/${p.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="card h-100 shadow-sm">
                <img
                  src={images[p.image]}
                  className="card-img-top"
                  alt={p.name}
                />

                <div className="card-body">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text">
                    ${Number(p.price).toLocaleString("es-CL")}
                  </p>

                  <span className="btn btn-primary">Ver detalle</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <Link to="/products" className="btn btn-outline-dark">
        Ver todos los productos
      </Link>
    </main>
  );
}

