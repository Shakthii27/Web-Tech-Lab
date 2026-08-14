import { useState, useMemo } from "react";
import {
  Search,
  PackageX,
  ShoppingCart,
  Star,
  Headphones,
  Monitor,
  Keyboard,
  BatteryCharging,
  Watch,
  Shirt,
  Footprints,
  Wheat,
  Droplet,
  Package,
  Leaf,
  ChevronDown,
  X,
} from "lucide-react";

const PRODUCTS = [
  { id: 1, name: "Wireless Earbuds Pro", category: "Electronics", price: 2499, mrp: 3499, quantity: 12, rating: 4.3, reviews: 812, icon: Headphones },
  { id: 2, name: '27" 4K Monitor', category: "Electronics", price: 18999, mrp: 22999, quantity: 0, rating: 4.6, reviews: 204, icon: Monitor },
  { id: 3, name: "Mechanical Keyboard", category: "Electronics", price: 3299, mrp: 3999, quantity: 7, rating: 4.1, reviews: 356, icon: Keyboard },
  { id: 4, name: "USB-C Power Bank 20000mAh", category: "Electronics", price: 1499, mrp: 1999, quantity: 0, rating: 4.0, reviews: 1204, icon: BatteryCharging },
  { id: 5, name: "Smart Fitness Band", category: "Electronics", price: 1999, mrp: 2499, quantity: 25, rating: 4.4, reviews: 967, icon: Watch },
  { id: 6, name: "Men's Cotton T-Shirt", category: "Clothing", price: 499, mrp: 799, quantity: 40, rating: 4.2, reviews: 530, icon: Shirt },
  { id: 7, name: "Women's Denim Jacket", category: "Clothing", price: 2199, mrp: 2999, quantity: 0, rating: 4.5, reviews: 189, icon: Shirt },
  { id: 8, name: "Running Shoes", category: "Clothing", price: 3499, mrp: 4499, quantity: 18, rating: 4.3, reviews: 742, icon: Footprints },
  { id: 9, name: "Wool Blend Sweater", category: "Clothing", price: 1799, mrp: 2299, quantity: 9, rating: 4.1, reviews: 96, icon: Shirt },
  { id: 10, name: "Formal Cotton Shirt", category: "Clothing", price: 899, mrp: 1199, quantity: 0, rating: 3.9, reviews: 271, icon: Shirt },
  { id: 11, name: "Basmati Rice 5kg", category: "Grocery", price: 649, mrp: 749, quantity: 60, rating: 4.6, reviews: 1520, icon: Wheat },
  { id: 12, name: "Organic Honey 500g", category: "Grocery", price: 349, mrp: 429, quantity: 22, rating: 4.4, reviews: 403, icon: Droplet },
  { id: 13, name: "Extra Virgin Olive Oil 1L", category: "Grocery", price: 899, mrp: 1099, quantity: 0, rating: 4.5, reviews: 288, icon: Droplet },
  { id: 14, name: "Almonds 1kg", category: "Grocery", price: 1099, mrp: 1349, quantity: 15, rating: 4.3, reviews: 611, icon: Package },
  { id: 15, name: "Green Tea Pack", category: "Grocery", price: 299, mrp: 399, quantity: 0, rating: 4.0, reviews: 154, icon: Leaf },
];

const CATEGORIES = ["All", "Electronics", "Clothing", "Grocery"];
const PRICE_RANGES = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "Under ₹500", min: 0, max: 500 },
  { label: "₹500 – ₹1,500", min: 500, max: 1500 },
  { label: "₹1,500 – ₹5,000", min: 1500, max: 5000 },
  { label: "Above ₹5,000", min: 5000, max: Infinity },
];
const SORT_OPTIONS = ["Featured", "Price: Low to High", "Price: High to Low", "Rating"];

const CATEGORY_COLOR = {
  Electronics: { bg: "#EAF1FE", fg: "#2D5FDB" },
  Clothing: { bg: "#FCEAF2", fg: "#C63C74" },
  Grocery: { bg: "#EAF6EC", fg: "#2E8B4E" },
};

function StarRating({ rating }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        background: "#2E8B4E",
        color: "#fff",
        fontSize: 12,
        fontWeight: 700,
        padding: "1.5px 6px",
        borderRadius: 4,
      }}
    >
      {rating.toFixed(1)} <Star size={10} fill="#fff" strokeWidth={0} />
    </span>
  );
}

export default function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [priceRangeIndex, setPriceRangeIndex] = useState(0);
  const [sortOption, setSortOption] = useState("Featured");
  const [cart, setCart] = useState({});
  const [sortOpen, setSortOpen] = useState(false);

  const activePriceRange = PRICE_RANGES[priceRangeIndex];

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesPrice =
        product.price >= activePriceRange.min &&
        product.price <= activePriceRange.max;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sortOption === "Price: Low to High") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortOption === "Price: High to Low") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortOption === "Rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [searchTerm, activeCategory, activePriceRange, sortOption]);

  const hasActiveFilters =
    searchTerm.trim() !== "" || activeCategory !== "All" || priceRangeIndex !== 0;

  const resetFilters = () => {
    setSearchTerm("");
    setActiveCategory("All");
    setPriceRangeIndex(0);
  };

  const cartCount = Object.values(cart).reduce((sum, n) => sum + n, 0);

  const addToCart = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F1F3F6",
        fontFamily: "'Inter', system-ui, sans-serif",
        color: "#1C1E1B",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .pc-card { transition: box-shadow 0.15s ease, transform 0.15s ease; }
        .pc-card:hover { box-shadow: 0 8px 20px rgba(20,20,30,0.10); transform: translateY(-2px); }
        .cat-row, .price-row { transition: background 0.12s ease; cursor: pointer; }
        .cat-row:hover, .price-row:hover { background: #F1F3F6; }
        .cta-btn { transition: background 0.15s ease, transform 0.1s ease; }
        .cta-btn:active:not(:disabled) { transform: scale(0.97); }
        input:focus-visible, button:focus-visible { outline: 2px solid #2D5FDB; outline-offset: 2px; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: #D3D7DE; border-radius: 8px; }
        @media (prefers-reduced-motion: reduce) { .pc-card, .cta-btn { transition: none; } }
        @media (max-width: 860px) {
          .pc-layout { grid-template-columns: 1fr !important; }
          .pc-sidebar { position: static !important; order: 2; }
        }
      `}</style>

      {/* Top bar */}
      <header
        style={{
          background: "#1A1A2E",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 20,
            color: "#FFFFFF",
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap",
          }}
        >
          market<span style={{ color: "#FF7A45" }}>ly</span>
        </div>

        <div style={{ position: "relative", flex: 1, maxWidth: 640 }}>
          <Search
            size={17}
            strokeWidth={2}
            color="#8A8D9A"
            style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for products, brands and more"
            style={{
              width: "100%",
              padding: "10px 14px 10px 40px",
              borderRadius: 8,
              border: "none",
              fontSize: 14.5,
              fontFamily: "inherit",
              background: "#FFFFFF",
              color: "#1C1E1B",
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              style={{
                position: "absolute",
                right: 10,
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#8A8D9A",
                display: "flex",
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "#FFFFFF",
            fontSize: 14,
            fontWeight: 600,
            whiteSpace: "nowrap",
            position: "relative",
          }}
        >
          <ShoppingCart size={19} strokeWidth={2} />
          Cart
          {cartCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: -9,
                right: -14,
                background: "#FF7A45",
                color: "#fff",
                fontSize: 10.5,
                fontWeight: 700,
                borderRadius: 999,
                minWidth: 17,
                height: 17,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 3px",
              }}
            >
              {cartCount}
            </span>
          )}
        </div>
      </header>

      <div
        className="pc-layout"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "20px 24px 64px",
          display: "grid",
          gridTemplateColumns: "240px 1fr",
          gap: 20,
          alignItems: "start",
        }}
      >
        {/* Sidebar filters */}
        <aside
          className="pc-sidebar"
          style={{
            background: "#FFFFFF",
            borderRadius: 10,
            border: "1px solid #E4E7EC",
            padding: "18px 16px",
            position: "sticky",
            top: 76,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <h2 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>Filters</h2>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                style={{
                  background: "none",
                  border: "none",
                  color: "#2D5FDB",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  padding: 0,
                }}
              >
                Clear
              </button>
            )}
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#6B6E7C", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>
              Category
            </div>
            {CATEGORIES.map((cat) => (
              <label
                key={cat}
                className="cat-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "6px 6px",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: activeCategory === cat ? 600 : 400,
                }}
              >
                <input
                  type="radio"
                  name="category"
                  checked={activeCategory === cat}
                  onChange={() => setActiveCategory(cat)}
                  style={{ accentColor: "#2D5FDB" }}
                />
                {cat}
              </label>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#6B6E7C", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>
              Price
            </div>
            {PRICE_RANGES.map((range, idx) => (
              <label
                key={range.label}
                className="price-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "6px 6px",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: priceRangeIndex === idx ? 600 : 400,
                }}
              >
                <input
                  type="radio"
                  name="price"
                  checked={priceRangeIndex === idx}
                  onChange={() => setPriceRangeIndex(idx)}
                  style={{ accentColor: "#2D5FDB" }}
                />
                {range.label}
              </label>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <main>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <p style={{ margin: 0, fontSize: 14, color: "#4B4D58" }}>
              <span style={{ fontWeight: 700, color: "#1C1E1B" }}>{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "result" : "results"}
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
              {searchTerm.trim() !== "" ? ` for "${searchTerm.trim()}"` : ""}
            </p>

            <div style={{ position: "relative" }}>
              <button
                onClick={() => setSortOpen((o) => !o)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "#FFFFFF",
                  border: "1px solid #D8DBE2",
                  borderRadius: 8,
                  padding: "8px 12px",
                  fontSize: 13.5,
                  fontWeight: 600,
                  fontFamily: "inherit",
                  cursor: "pointer",
                }}
              >
                Sort: {sortOption}
                <ChevronDown size={14} />
              </button>
              {sortOpen && (
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "calc(100% + 4px)",
                    background: "#FFFFFF",
                    border: "1px solid #E4E7EC",
                    borderRadius: 8,
                    boxShadow: "0 8px 20px rgba(20,20,30,0.12)",
                    minWidth: 190,
                    zIndex: 5,
                    overflow: "hidden",
                  }}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <div
                      key={opt}
                      onClick={() => {
                        setSortOption(opt);
                        setSortOpen(false);
                      }}
                      style={{
                        padding: "9px 12px",
                        fontSize: 13.5,
                        fontWeight: opt === sortOption ? 700 : 400,
                        color: opt === sortOption ? "#2D5FDB" : "#1C1E1B",
                        cursor: "pointer",
                        background: opt === sortOption ? "#EAF1FE" : "transparent",
                      }}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div
              style={{
                background: "#FFFFFF",
                border: "1px dashed #D8DBE2",
                borderRadius: 10,
                padding: "56px 20px",
                textAlign: "center",
                color: "#6B6E7C",
              }}
            >
              <PackageX size={30} strokeWidth={1.5} style={{ marginBottom: 10 }} />
              <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#1C1E1B" }}>
                No products match your filters
              </p>
              <p style={{ margin: "4px 0 0", fontSize: 13.5 }}>
                Try a different search term or widen your price range.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: 14,
              }}
            >
              {filteredProducts.map((product) => {
                const outOfStock = product.quantity === 0;
                const Icon = product.icon;
                const colors = CATEGORY_COLOR[product.category];
                const discount = Math.round(
                  ((product.mrp - product.price) / product.mrp) * 100
                );
                const inCart = cart[product.id] || 0;

                return (
                  <div
                    key={product.id}
                    className="pc-card"
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E4E7EC",
                      borderRadius: 10,
                      padding: 14,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        background: colors.bg,
                        borderRadius: 8,
                        height: 120,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 12,
                        opacity: outOfStock ? 0.5 : 1,
                      }}
                    >
                      <Icon size={40} strokeWidth={1.5} color={colors.fg} />
                      {discount > 0 && !outOfStock && (
                        <span
                          style={{
                            position: "absolute",
                            top: 8,
                            left: 8,
                            background: "#FF7A45",
                            color: "#fff",
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: "2px 7px",
                            borderRadius: 4,
                          }}
                        >
                          {discount}% OFF
                        </span>
                      )}
                      {outOfStock && (
                        <span
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            fontWeight: 700,
                            color: "#8A8D9A",
                            letterSpacing: "0.04em",
                            textTransform: "uppercase",
                          }}
                        >
                          Out of stock
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: colors.fg,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginBottom: 4,
                      }}
                    >
                      {product.category}
                    </div>

                    <h3
                      style={{
                        fontSize: 14.5,
                        fontWeight: 600,
                        margin: "0 0 6px",
                        lineHeight: 1.35,
                        minHeight: 39,
                      }}
                    >
                      {product.name}
                    </h3>

                    <div style={{ marginBottom: 8 }}>
                      <StarRating rating={product.rating} />
                      <span style={{ fontSize: 12, color: "#8A8D9A", marginLeft: 6 }}>
                        ({product.reviews.toLocaleString("en-IN")})
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "baseline", gap: 7, marginBottom: 12 }}>
                      <span style={{ fontSize: 17, fontWeight: 700 }}>
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      {product.mrp > product.price && (
                        <span
                          style={{
                            fontSize: 12.5,
                            color: "#8A8D9A",
                            textDecoration: "line-through",
                          }}
                        >
                          ₹{product.mrp.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    <button
                      className="cta-btn"
                      disabled={outOfStock}
                      onClick={() => addToCart(product.id)}
                      style={{
                        marginTop: "auto",
                        border: "none",
                        borderRadius: 7,
                        padding: "9px 10px",
                        fontSize: 13.5,
                        fontWeight: 700,
                        fontFamily: "inherit",
                        cursor: outOfStock ? "not-allowed" : "pointer",
                        background: outOfStock ? "#EDEEF2" : inCart > 0 ? "#1C1E1B" : "#FF7A45",
                        color: outOfStock ? "#A0A3AD" : "#FFFFFF",
                      }}
                    >
                      {outOfStock ? "Unavailable" : inCart > 0 ? `In cart · ${inCart}` : "Add to cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
