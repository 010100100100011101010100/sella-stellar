const SAMPLE_LISTINGS = [
  { id: "1", name: "Weather Forecast API", price: "0.50", chain: "stellar" },
  { id: "2", name: "Sentiment Analysis", price: "1.00", chain: "stellar" },
  { id: "3", name: "Address Verification", price: "0.25", chain: "stellar" },
];

export function FeaturedListings() {
  return (
    <section className="featured">
      <h2>Featured</h2>
      <div className="listing-grid">
        {SAMPLE_LISTINGS.map((item) => (
          <div key={item.id} className="listing-card">
            <h3>{item.name}</h3>
            <span className="price">{item.price} USDC</span>
            <button className="btn-outline">Try Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}
