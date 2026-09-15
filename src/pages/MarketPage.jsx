import { useEffect, useState } from "react";
import { getProductList } from "../api/productService";
import ProductCard from "../components/ProductCard";
import { useWindowWidth } from "../hooks/useWindowWidth";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MarketPage.css";
import { useProducts } from "../hooks/useProducts";

function MarketPage() {
  const [bestProducts, setBestProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [orderBy, setOrderBy] = useState("recent");
  const [page, setPage] = useState(1);

  const width = useWindowWidth();

  let pageSize = 4;

  if (width >= 1200) {
    pageSize = 10;
  } else if (width >= 768) {
    pageSize = 6;
  }

  const {
  products,
  totalCount,
  loading,
  error,
} = useProducts({
  page,
  pageSize,
  keyword,
  orderBy,
});

  useEffect(() => {
    async function loadBestProducts() {
      const bestData = await getProductList(
        1,
        4,
        "",
        "favorite"
      );

      setBestProducts(bestData.list);
    }

    loadBestProducts();
  }, []);

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
  <>
    <Header />

    <main className="market-page">
      <section className="section">
        <h2>베스트 상품</h2>

        <div className="best-grid">
          {bestProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      <section className="section">
      <div className="section-header">
        <h2>판매 중인 상품</h2>

        <div className="section-actions">
          <button className="register-button">
            상품 등록하기
          </button>

          <div className="controls">
            <input
              type="text"
              placeholder="검색할 상품을 입력해주세요"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setPage(1);
              }}
            />

            <select
              value={orderBy}
              onChange={(e) => {
                setOrderBy(e.target.value);
                setPage(1);
              }}
            >
              <option value="recent">최신순</option>
              <option value="favorite">좋아요순</option>
            </select>
          </div>
        </div>
      </div>

    {loading && (
      <p className="status-message">
        상품을 불러오는 중입니다...
      </p>
    )}

    {error && (
      <p className="status-message error-message">
        상품을 불러오지 못했습니다.
      </p>
    )}

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        <div className="pagination">
  <button
    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
    disabled={page === 1}
  >
    &lt;
  </button>

  {Array.from({ length: Math.min(totalPages, 5) }, (_, index) => {
    let startPage = Math.max(page - 2, 1);

    if (startPage + 4 > totalPages) {
      startPage = Math.max(totalPages - 4, 1);
    }

    const pageNumber = startPage + index;

    return (
      <button
        key={pageNumber}
        onClick={() => setPage(pageNumber)}
        className={page === pageNumber ? "active" : ""}
      >
        {pageNumber}
      </button>
    );
  })}

  <button
    onClick={() =>
      setPage((prev) => Math.min(prev + 1, totalPages))
    }
    disabled={page === totalPages}
  >
    &gt;
  </button>
</div>
      </section>
    </main>

    <Footer />
  </>
);
}

export default MarketPage;