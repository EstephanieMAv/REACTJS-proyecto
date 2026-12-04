import { useEffect, useState } from "react";
import { Loading } from "../Loading/Loading";
import { ItemList } from "../ItemList/ItemList";
import { getProducts } from "../../services/productsServices";

export const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [errors, setError] = useState(null);
  const [loading, setLoad] = useState(true);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setError(error.message))
      .finally(() => setLoad(false));
  }, []);

  if (loading) return <Loading />;
  if (errors) return <p>{errors}</p>;

  return (
    <section>
      <h1>Productos</h1>
      <ItemList products={products} />
    </section>
  );
};
