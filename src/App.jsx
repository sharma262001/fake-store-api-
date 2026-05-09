import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setProducts(data);
      });
  }, []);

  return (
    <div>
      <h1>Fake Store API</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.title}</h2>

          <img
            src={product.image}
            alt={product.title}
            width="100"
          />

          <p>₹ {product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default App;