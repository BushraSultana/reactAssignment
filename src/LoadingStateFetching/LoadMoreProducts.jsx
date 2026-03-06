import { useState, useEffect } from "react";
 
function LoadMoreProducts() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
 
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?_limit=5&_page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts((prevProducts) => [...prevProducts, ...data]);
      })
      .catch((error) => console.error(error));
  }, [page]);
 
  const loadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };
 
  return (
    <div>
      <h2>Posts</h2>
 
      <ul>
        {products.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
 
      <button onClick={loadMore}>Load More</button>
    </div>
  );
}
 
export default LoadMoreProducts;