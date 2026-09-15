import { useEffect, useState } from "react";
import { getProductList } from "../api/productService";

export function useProducts({
  page,
  pageSize,
  keyword,
  orderBy,
}) {
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);

        const data = await getProductList(
          page,
          pageSize,
          keyword,
          orderBy
        );

        setProducts(data.list);
        setTotalCount(data.totalCount);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [page, pageSize, keyword, orderBy]);

  return {
    products,
    totalCount,
    loading,
    error,
  };
}