function Hero({ title, highlight, description, buttonText }) {
  return (
    <section className="hero">
      

      <h1>
        {title}
        <br />
        <span>{highlight}</span>
      </h1>

      <p>{description}</p>

      <div className="hero-buttons">
        <button className="primary-button">{buttonText}</button>
        <button className="secondary-button">Documentation</button>
      </div>
    </section>
  );
}

export default Hero;