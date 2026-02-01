import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart } = useContext(CartContext);

  if (cart.length === 0) {
    return <h2>Your cart is empty</h2>;
  }

  return (
    <div>
      {cart.map((item) => (
        <div
          key={item.id}
          style={{ borderBottom: "1px solid #ccc", padding: "10px" }}
        >
          <h3>{item.title}</h3>
          <p>Price: ${item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Cart;
