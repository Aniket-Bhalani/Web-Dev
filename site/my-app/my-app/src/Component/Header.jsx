function Header(){
    return(
        <nav className="navbar">
            <div className="container">
                <div className="nav-brand">
                    <a href="#home" className="nav-brand">
                        DORSIN
                    </a>
                </div>
                <ul className="nav-menu">
                    <li>
                        <a href="#home">
                            Home
                        </a>
                    </li>
                    <li>
                        <a href="#features">
                            Features
                        </a>
                    </li>
                    <li>
                        <a href="#about">
                            About
                        </a>
                    </li>
                    <li>
                        <a href="#pricing">
                            Pricing
                        </a>
                    </li>
                    <li>
                        <a href="#contact">
                            Contact
                        </a>
                    </li>
                </ul>
                <div className="nav-actions">
                    <a href="#" className="btn-login">
                        Login
                    </a>
                    <a href="#" className="btn-primary">
                        Get Started
                    </a>
                </div>
            </div>
        </nav>
    )
}

export default Header