function Contact() {
  return (
    <section className="inner-page contact-page">
      <span className="section-label">CONTACT US</span>
      <h1>Let's Talk About Your Business</h1>

      <p>
        Have questions? Send us a message and our team will get
        back to you.
      </p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <input type="text" placeholder="Subject" />
        <textarea placeholder="Your Message" rows="5"></textarea>

        <button type="button" className="primary-button">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;