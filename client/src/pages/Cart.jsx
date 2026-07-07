import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import API from "../services/api";
import "../styles/Cart.css";

function Cart() {

  const { cart, removeFromCart } = useContext(CartContext);


  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );


  const placeOrder = async () => {

    try {

      const orderData = {
        user: "6a4c77539e4d53378739d92d",

        products: cart.map((item) => ({
          product: item._id,
          quantity: 1
        })),

        totalPrice: totalPrice
      };


      const response = await API.post("/orders", orderData);

      console.log(response.data);

      alert("Order placed successfully");


    } catch (error) {

      console.log(error);

      alert("Order failed");

    }

  };


  return (
    <div>

      <h1>Cart</h1>


      {
        cart.length === 0 ? (

          <p>Your cart is empty</p>

        ) : (

          <>

            {
              cart.map((item) => (

                <div className="cart-item" key={item._id}>

                  <h2>{item.name}</h2>

                  <p>Price: ₹{item.price}</p>


                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>


                </div>

              ))
            }


            <h2>
              Total: ₹{totalPrice}
            </h2>


            <button
              className="order-btn"
              onClick={placeOrder}
            >
              Place Order
            </button>


          </>

        )
      }


    </div>
  );
}

export default Cart;