import "./Navbar.css";

function Navbar() {

    return(
        <nav className="navbar">
            <h1 className="logo">Rank Flix</h1>

            <ul className="nav-list">

                <li> <a href="#inicio">Inicio</a> </li>

                <li><a href="#descripcion">Descripción</a> </li>

                <li><a href="#categorias">Categorías</a> </li>

                <li><a href="#contacto">Contacto</a> </li>

            </ul>

        </nav>
    )
}

export default Navbar;
  
