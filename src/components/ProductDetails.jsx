import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(location.state?.product || null);

  // useEffect(() => {
  //   axios
  //     .get(`https://fakestoreapi.com/products/${id}`)
  //     .then((res) => setProduct(res.data))
  //     .catch((err) => console.log(err));
  // }, [id]);

  // useEffect( () => {
  //   const fetchproducts = async () => {
  //     try {
  //       const response = await axios.get(
  //         `https://fakestoreapi.com/products/${id}`,
  //       );
  //       // console.log(response.data)
  //       setProduct(response.data);
  //     } catch (error) {
  //       console.log(error);
  //     }
     
  //   };
  //    fetchproducts();
  // }, [id]);

  if (!product) {
    return <h2 style={{ padding: "40px" }}>Loading...</h2>;
  }

  return (
    <div className="product-details">
      <Link to="/products">← Back to Products</Link>
      <br />
      <img src={product.image} alt={product.title} />
      <h1>{product.title}</h1>
      <p className="price">${product.price}</p>
      <p>{product.description}</p>
      <p>
        <b>Category:</b> {product.category}
      </p>

      <button className="btn">Add to Cart</button>
      <br />
      <br />
    </div>
  );
}

export default ProductDetails;
