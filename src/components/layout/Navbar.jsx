import "@/app/styles/style.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <span className="logo"><a href="/">Growvia</a></span>

        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>

        <a href="/contact" className="btn-contact">Contact Us</a>
      </div>
    </nav>
  );
}

