import React from "react";
import bannerImage from "../banner.jpeg";

const storeHighlights = ["Trendy products", "Best quality", "Great prices", "Fast delivery"];

function App() {
  return (
    <main className="launch-page">
      <header className="site-header" aria-label="Click Kar header">
        <a className="brand" href="/" aria-label="Click Kar home">
          <span className="brand-mark">C</span>
          <span className="brand-text">
            <span className="brand-name">
              <span>Click</span>
              <span>Kar</span>
            </span>
            <span className="brand-tagline">Online Store</span>
          </span>
        </a>
        <span className="launch-status">
          <span className="status-dot" aria-hidden="true"></span>
          Launching Soon
        </span>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">Online shopping destination</p>
          <h1 id="page-title">Something exciting is coming soon.</h1>
          <p className="intro">
            Click Kar is getting ready to bring you quality products, sharp prices,
            and a smooth shopping experience.
          </p>
        </div>

        <div className="banner-wrap" aria-label="Click Kar coming soon banner">
          <img src={bannerImage} alt="Click Kar ecommerce store coming soon" />
        </div>
      </section>

      <section className="highlights" aria-label="Store highlights">
        {storeHighlights.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </section>
    </main>
  );
}

export default App;
