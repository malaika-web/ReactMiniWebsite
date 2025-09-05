import "./Navbar.css";

function Navbar({ setPage, cartCount }) {
  return (
    <nav className="navbar">
      <div className="logo">Elite Picks </div>
      <ul>
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("about")}>Products</li>
        <li onClick={() => setPage("contact")}>Contact</li>
        <li className="cart">🛒 {cartCount}</li>
      </ul>
    </nav>
  );
}

export default Navbar;
