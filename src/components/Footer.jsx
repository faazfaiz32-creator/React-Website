function Footer({ logo, description }) {
  return (
    <footer className="footer">
      <h2>{logo}</h2>
      <p>{description}</p>
      <p className="copyright">
        © 2026 {logo}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;