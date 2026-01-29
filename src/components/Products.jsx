import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);

  // useEffect(() => {
  //   axios
  //     .get("https://fakestoreapi.com/products")
  //     .then((res) => setProducts(res.data))
  //     .catch((err) => console.log(err));
  // }, []);

  useEffect( () => {
    const fetchproducts = async () => {
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/`
        );
        // console.log(response.data)
        setProducts(response.data);
      } catch (error) {
        console.log(error);
      }
      
    };
    fetchproducts();
  }, []);

  const styles = {
    products: {
      padding: "40px",
      backgroundColor: "#f8f9fa",
      minHeight: "100vh",
    },
    heading: {
      textAlign: "center",
      marginBottom: "30px",
      fontSize: "2.2rem",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "25px",
    },
    card: {
      backgroundColor: "#fff",
      borderRadius: "15px",
      padding: "20px",
      textAlign: "center",
      boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
    },
    image: {
      width: "100%",
      height: "180px",
      objectFit: "contain",
      marginBottom: "15px",
    },
    title: {
      fontSize: "1rem",
      height: "42px",
      overflow: "hidden",
      marginBottom: "10px",
    },
    price: {
      fontSize: "1.2rem",
      fontWeight: "bold",
      marginBottom: "15px",
    },
    btn: {
      display: "inline-block",
      padding: "10px 20px",
      backgroundColor: "#667eea",
      color: "#fff",
      borderRadius: "20px",
      textDecoration: "none",
      fontSize: "0.9rem",
    },
  };


  return (
    <div style={styles.products}>
      <h1 style={styles.heading}>Our Products</h1>

      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <img src={product.image} alt={product.title} style={styles.image} />

            <h3 style={styles.title}>{product.title}</h3>
            <p style={styles.price}>${product.price}</p>

            <Link to={`/products/${product.id}`} style={styles.btn} state={{product}}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;


