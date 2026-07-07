import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

  return (
    <nav>

      <h2>E-Commerce</h2>

      <Link to="/">Home</Link>
      {" | "}

      <Link to="/products">Products</Link>
      {" | "}

      <Link to="/login">Login</Link>
      {" | "}

      <Link to="/register">Register</Link>
      {" | "}

      <Link to="/cart">Cart</Link>

    </nav>
  );
}

export default Navbar;