import "./Header.css"

const Header = () => {
    return (
        <header>
            <nav className="navbar__container">
                <p className="navbar__logo"> KC.</p>
                <ul className="navbar__menu">
                    <li><a href="#">Inicio</a></li>
                    <li><a href="#">Sobre mi</a></li>
                    <li><a href="#">Habilidades</a></li>
                    <li><a href="#">Proyectos</a></li>
                    <li><a href="#">Contacto</a></li>
                </ul>
            </nav>
        </header>
    )
}
export default Header