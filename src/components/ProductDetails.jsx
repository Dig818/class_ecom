import { useContext, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(location.state?.product || null);
  const { addToCart, cart } = useContext(CartContext);

  if (!product) {
    return <h2 style={{ padding: "40px" }}>Loading...</h2>;
  }

  return (
    <div style={styles.container}>
      <Link to="/products" style={styles.backLink}>
        ← Back to Products
      </Link>

      <div style={styles.productWrapper}>
        <img src={product.image} alt={product.title} style={styles.image} />

        <div style={styles.info}>
          <h1 style={styles.title}>{product.title}</h1>
          <p style={styles.price}>${product.price}</p>
          <p style={styles.description}>{product.description}</p>
          <p style={styles.category}>
            <b>Category:</b> {product.category}
          </p>

          <button style={styles.btn} onClick={() => addToCart(product)}>
            Add to Cart
          </button>

          <p style={styles.cartInfo}>Items in cart: {cart.length}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;

const styles = {
  container: {
    padding: "40px",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  },
  backLink: {
    textDecoration: "none",
    color: "#667eea",
    marginBottom: "20px",
    display: "inline-block",
    fontWeight: "500",
  },
  productWrapper: {
    display: "flex",
    flexDirection: "row",
    gap: "40px",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  image: {
    width: "300px",
    height: "300px",
    objectFit: "contain",
    borderRadius: "10px",
    backgroundColor: "#fff",
    padding: "15px",
    boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
    transition: "transform 0.3s",
  },
  info: {
    flex: 1,
    maxWidth: "600px",
  },
  title: {
    fontSize: "1.8rem",
    marginBottom: "15px",
    color: "#222",
  },
  price: {
    fontSize: "1.4rem",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#667eea",
  },
  description: {
    fontSize: "1rem",
    marginBottom: "15px",
    lineHeight: "1.5",
    color: "#555",
  },
  category: {
    fontSize: "0.95rem",
    marginBottom: "20px",
    color: "#777",
  },
  btn: {
    padding: "10px 25px",
    fontSize: "1rem",
    color: "#fff",
    backgroundColor: "#667eea",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  cartInfo: {
    marginTop: "15px",
    fontWeight: "500",
    color: "#333",
  },
};
