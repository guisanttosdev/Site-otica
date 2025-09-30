import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Óptica Visualize</Link>
        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/produtos">Produtos</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/contato">Contato</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/formulario">Formulário</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
