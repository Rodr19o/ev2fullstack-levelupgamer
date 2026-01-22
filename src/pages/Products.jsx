import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../utils/storage";
import { images } from "../data/images";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  return (
    <main className="container mt-4">
      <h1>Productos</h1>
      <p>Explora nuestros productos disponibles en LevelUpGamer</p>

      <div className="row mt-4">
        {products.length === 0 ? (
          <p>No hay productos cargados.</p>
        ) : (
          products.map((p) => (
            <div key={p.id} className="col-md-4 mb-4">
              <Link
                to={`/product/${p.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card h-100 shadow-sm">
                  <img
                    src={images[p.image] || images["mouse.jpg"]}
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
          ))
        )}
      </div>
    </main>
  );
}
