import { useCart } from "../api/queries";

export default function Cart() {
  const { data } = useCart();

  if (!data || data.length === 0) {
    return <h2 style={{ padding: "20px" }}>Cart is Empty</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {data.map((item) => (
        <div key={item.id}>
          <p>
            {item.title} × {item.quantity}
          </p>
        </div>
      ))}
    </div>
  );
}



