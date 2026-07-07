import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { CartContext } from "../context/CartContext";
import "../styles/Products.css";

function Products() {

  const [products, setProducts] = useState([]);

  const { addToCart } = useContext(CartContext);


  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const response = await API.get("/products");

        console.log("Products Response:", response.data);

        setProducts(response.data.products || []);

      } catch (error) {

        console.log("Products Error:", error);

      }

    };

    fetchProducts();

  }, []);


  return (
    <div>

      <h1>Products</h1>

      {
        products.length === 0 ? (

          <p>No Products Available</p>

        ) : (

          products.map((product) => (

            <div className="product-card" key={product._id}>

              <h2>{product.name}</h2>

              <p>{product.description}</p>

              <p>Category: {product.category}</p>

              <p>Price: ₹{product.price}</p>

              <p>Stock: {product.stock}</p>


              <button className="cart-btn" onClick={() => addToCart(product)}>
                Add to Cart
              </button>

            </div>

          ))

        )
      }

    </div>
  );
}

export default Products;