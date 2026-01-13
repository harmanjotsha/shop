import { useParams } from "react-router-dom";
import { useProductById, useAddToCart } from "../api/queries";

export default function ProductDetails() {
  const { id } = useParams();
  const { data, isLoading } = useProductById(id);
  const addToCart = useAddToCart();

  if (isLoading) return <p>Loading...</p>;
  if (!data) return <p>Product not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <img
        src={data.image}
        alt={data.title}
        style={{ width: "200px", height: "200px", objectFit: "contain" }}
      />

      <h2>{data.title}</h2>
      <p>₹{data.price}</p>
      <p>{data.description}</p>

      <button
        onClick={() =>
          addToCart.mutate({
            id: data.id,
            title: data.title,
            price: data.price,
          })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

