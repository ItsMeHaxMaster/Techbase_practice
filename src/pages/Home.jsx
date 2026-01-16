import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to Techbase</h1>
        <p>
          Your premier destination for cutting-edge technology products.
          Discover the latest smartphones, laptops, audio equipment, and more
          with unbeatable prices and quality.
        </p>
        <Link to="/products" className="cta-button">
          Browse Products
        </Link>
      </div>

      <div className="home-features">
        <div className="feature-card">
          <div className="feature-icon">📱</div>
          <h3>Latest Tech</h3>
          <p>
            Stay ahead with the newest technology releases from top brands
            worldwide.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">💰</div>
          <h3>Best Prices</h3>
          <p>
            Competitive pricing on all products with regular discounts and
            special offers.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Fast Delivery</h3>
          <p>
            Quick and reliable shipping to get your products to you as fast as
            possible.
          </p>
        </div>
      </div>
    </div>
  );
}
