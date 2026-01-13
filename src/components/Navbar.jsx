import { Link } from "react-router-dom";
import { useCart } from "../api/queries";

export default function Navbar() {
  const { data: cart } = useCart();

  const count = cart?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <nav style={nav}>
      <Link to="/" style={link}>Home</Link>

      <Link to="/cart" style={link}>
        Cart ({count})
      </Link>
    </nav>
  );
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 20px",
  background: "#222",
};

const link = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "18px",
};
