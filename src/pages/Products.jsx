import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import "./Products.css";

const Products = () => {
  const [products] = useState([
    {
      id: "1",
      nev: "iPhone 15 Pro",
      kateg: "Smartphones",
      leiras:
        "Latest Apple flagship with A17 Pro chip, titanium design, and advanced camera system.",
      price: 999,
    },
    {
      id: "2",
      nev: "MacBook Pro M3",
      kateg: "Laptops",
      leiras:
        "Powerful laptop with M3 chip, stunning Liquid Retina display, and up to 22 hours battery life.",
      price: 1999,
    },
    {
      id: "3",
      nev: "Samsung Galaxy S24 Ultra",
      kateg: "Smartphones",
      leiras:
        "Premium Android phone with S Pen, 200MP camera, and AI-powered features.",
      price: 1199,
    },
    {
      id: "4",
      nev: "Sony WH-1000XM5",
      kateg: "Audio",
      leiras:
        "Industry-leading noise cancelling headphones with exceptional sound quality and 30-hour battery.",
      price: 399,
    },
    {
      id: "5",
      nev: "Dell XPS 15",
      kateg: "Laptops",
      leiras:
        "Premium Windows laptop with InfinityEdge display, powerful Intel Core processor, and sleek design.",
      price: 1599,
    },
    {
      id: "6",
      nev: "iPad Pro 12.9",
      kateg: "Tablets",
      leiras:
        "Professional tablet with M2 chip, ProMotion display, and support for Apple Pencil.",
      price: 1099,
    },
    {
      id: "7",
      nev: "AirPods Pro 2",
      kateg: "Audio",
      leiras:
        "Premium wireless earbuds with adaptive audio, active noise cancellation, and spatial audio.",
      price: 249,
    },
    {
      id: "8",
      nev: "LG OLED C3",
      kateg: "TVs",
      leiras:
        "55-inch 4K OLED TV with self-lit pixels, Dolby Vision, and gaming features.",
      price: 1399,
    },
    {
      id: "9",
      nev: "PlayStation 5",
      kateg: "Gaming",
      leiras:
        "Next-gen gaming console with ultra-high speed SSD, ray tracing, and 4K gaming support.",
      price: 499,
    },
    {
      id: "10",
      nev: "Logitech MX Master 3S",
      kateg: "Accessories",
      leiras:
        "Premium wireless mouse with MagSpeed scrolling, customizable buttons, and ergonomic design.",
      price: 99,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [searchFields, setSearchFields] = useState({
    id: true,
    nev: true,
    kateg: true,
    leiras: true,
  });
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleCheckboxChange = (field) => {
    setSearchFields((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleCheckAll = () => {
    const allChecked = Object.values(searchFields).every((value) => value);
    setSearchFields({
      id: !allChecked,
      nev: !allChecked,
      kateg: !allChecked,
      leiras: !allChecked,
    });
  };

  const allChecked = Object.values(searchFields).every((value) => value);

  const filteredProducts = products.filter((product) => {
    const min = minPrice === "" ? 0 : parseFloat(minPrice);
    const max = maxPrice === "" ? Infinity : parseFloat(maxPrice);
    const withinPriceRange = product.price >= min && product.price <= max;

    if (!withinPriceRange) return false;

    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      (searchFields.id && product.id.toLowerCase().includes(search)) ||
      (searchFields.nev && product.nev.toLowerCase().includes(search)) ||
      (searchFields.kateg && product.kateg.toLowerCase().includes(search)) ||
      (searchFields.leiras && product.leiras.toLowerCase().includes(search))
    );
  });

  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.nev} added to cart!`, "success");
  };

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm bg-light">
            <div className="card-body">
              <div className="row align-items-center mb-3">
                <div className="col-auto">
                  <label className="form-label fw-semibold mb-0">Search:</label>
                </div>
                <div className="col-md-4">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search products..."
                    className="form-control"
                  />
                </div>
                <div className="col-auto">
                  <span className="badge bg-primary fs-6">
                    {filteredProducts.length} product(s) found
                  </span>
                </div>
              </div>
              <div className="row align-items-center mb-3">
                <div className="col-auto">
                  <label className="form-label fw-semibold mb-0">
                    Price Range:
                  </label>
                </div>
                <div className="col-auto">
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Min"
                    className="form-control"
                    style={{ width: "100px" }}
                    min="0"
                  />
                </div>
                <div className="col-auto">
                  <span>-</span>
                </div>
                <div className="col-auto">
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max"
                    className="form-control"
                    style={{ width: "100px" }}
                    min="0"
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-12">
                  <label className="form-label fw-semibold mb-2">
                    Search in:
                  </label>
                  <div className="d-flex gap-3 flex-wrap">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="checkAll"
                        checked={allChecked}
                        onChange={handleCheckAll}
                      />
                      <label
                        className="form-check-label fw-bold"
                        htmlFor="checkAll"
                      >
                        All
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="checkId"
                        checked={searchFields.id}
                        onChange={() => handleCheckboxChange("id")}
                      />
                      <label className="form-check-label" htmlFor="checkId">
                        ID
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="checkNev"
                        checked={searchFields.nev}
                        onChange={() => handleCheckboxChange("nev")}
                      />
                      <label className="form-check-label" htmlFor="checkNev">
                        Name
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="checkKateg"
                        checked={searchFields.kateg}
                        onChange={() => handleCheckboxChange("kateg")}
                      />
                      <label className="form-check-label" htmlFor="checkKateg">
                        Category
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="checkLeiras"
                        checked={searchFields.leiras}
                        onChange={() => handleCheckboxChange("leiras")}
                      />
                      <label className="form-check-label" htmlFor="checkLeiras">
                        Description
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 product-card">
              <div className="card-header bg-primary text-white">
                <h5 className="card-title mb-0 fw-bold">{product.nev}</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <span className="badge bg-success fs-6">{product.kateg}</span>
                </div>
                <p className="product-description">{product.leiras}</p>
                <h4 className="product-price">${product.price}</h4>
                <button
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  🛒 Add to Cart
                </button>
              </div>
              <div className="card-footer bg-transparent border-top-0">
                <small className="text-muted">Product ID: {product.id}</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center mt-5">
          <div className="alert alert-warning d-inline-block">
            <h5>✗ No products found</h5>
            <p className="mb-0">Try a different ID or clear the search.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
