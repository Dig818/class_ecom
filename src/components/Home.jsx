import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const styles = {
    container: {
      height: "80vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      
      color: "#000000",
      textAlign: "center",
      padding: "20px",
    },
    title: {
      fontSize: "3rem",
      marginBottom: "10px",
    },
    subtitle: {
      fontSize: "1.2rem",
      marginBottom: "30px",
      maxWidth: "500px",
    },
    button: {
      padding: "12px 30px",
      fontSize: "1rem",
      border: "none",
      borderRadius: "25px",
      backgroundColor: "#222",
      color: "#fff",
      cursor: "pointer",
    },
  };


  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to MyStore 🛒</h1>
      <p style={styles.subtitle}>
        Discover quality products at the best prices.
      </p>

      <button style={styles.button} onClick={() => navigate("/products")}>
        Browse Products
      </button>
    </div>
  );
}

export default Home;


