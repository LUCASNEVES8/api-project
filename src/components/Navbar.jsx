import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">ViaCEP</Link>
      <Link to="/pokemon">Pokédex</Link>
    </nav>
  );
}