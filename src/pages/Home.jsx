import Hero from "../components/Hero";
import Cards from "../components/Cards";

import code from "../assets/code.png";
import monitor from "../assets/monitor.png";
import smartphone from "../assets/smartphone.png";

function Home() {
  return (
    <>
      <Hero
        title="Welcome to MyWebsite"
        highlight="Software solutions for you"
        description="Multitenancy-based application that enables tenants to manage expenses, purchases, sales, payments, accounting, inventory, and more."
        buttonText="Know More"
      />

      <section className="services-section">
        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Everything You Need</h2>
          <p>Simple tools to manage and grow your business.</p>
        </div>

        <div className="cards-container">
          <Cards
            image={monitor}
            title="POS Management"
            description="Manage your sales and transactions easily with our simple POS system."
          />

          <Cards
            image={code}
            title="Inventory Management"
            description="Track your products, stock levels, and purchases in one place."
          />

          <Cards
            image={smartphone}
            title="Business Analytics"
            description="Understand your business performance with useful reports."
          />
        </div>
      </section>
    </>
  );
}

export default Home;