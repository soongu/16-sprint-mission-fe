const FALLBACK_IMAGE =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text
        x="50%"
        y="50%"
        dominant-baseline="middle"
        text-anchor="middle"
        fill="#9ca3af"
        font-size="24"
        font-family="Arial, sans-serif"
      >
        No Image
      </text>
    </svg>
  `);

function ProductCard({ product }) {
  const imageUrl = product.images?.[0] || FALLBACK_IMAGE;

  return (
    <div className="product-card">
      <img
        className="product-image"
        src={imageUrl}
        alt={product.name}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
      />

      <p className="product-name">
        {product.name}
      </p>

      <p className="product-price">
        {product.price.toLocaleString()}원
      </p>

      <p className="product-favorite">
        ♡ {product.favoriteCount}
      </p>
    </div>
  );
}

export default ProductCard;