import { useProducts, useAddToCart } from "../api/queries";
import { Link } from "react-router-dom";

export default function Home() {
  const { data, isLoading } = useProducts();
  const addToCart = useAddToCart();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div style={grid}>
      {data.map((p) => (
        <div key={p.id} style={card}>
          <img
            src={p.image}
            alt={p.title}
            style={{
              width: "100%",
              height: "150px",
              objectFit: "contain",
            }}
          />

          <h3>{p.title}</h3>
          <p>₹{p.price}</p>

          <div style={{ display: "flex", gap: "10px" }}>
            <Link to={`/product/${p.id}`}>View</Link>

            <button
              onClick={() =>
                addToCart.mutate({
                  id: p.id,
                  title: p.title,
                  price: p.price,
                })
              }
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  padding: "20px",
};

const card = {
  border: "1px solid #ddd",
  padding: "15px",
  borderRadius: "8px",
  background: "#fff",
};


