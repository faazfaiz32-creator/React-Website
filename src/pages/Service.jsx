import Cards from "../components/Cards";

import code from "../assets/code.png";
import monitor from "../assets/monitor.png";
import smartphone from "../assets/smartphone.png";

function Service() {
  return (
    <section className="services-section service-page">
      <div className="section-heading">
        <span>OUR SERVICES</span>
        <h1>What We Offer</h1>
        <p>Powerful features to help manage your business.</p>
      </div>

      <div className="cards-container">
        <Cards
          image={monitor}
          title="POS System"
          description="Manage billing, sales, and customer transactions."
        />

        <Cards
          image={code}
          title="Inventory"
          description="Organize products, stock, and purchases."
        />

        <Cards
          image={smartphone}
          title="Accounting"
          description="Keep track of expenses, payments, and reports."
        />
      </div>
    </section>
  );
}

export default Service;