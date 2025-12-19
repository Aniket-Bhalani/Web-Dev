function Header(){
    return (
        <header className="header">
            <div className="container flex wrap space-between">
                <div className="logo">
                    <a href="#">
                        <img src={require('../Image/logo_two.png')} alt="" />
                    </a>
                </div>
                <nav className='flex wrap align-center'>
                    <ul className="main-menu flex wrap">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Services</a></li>
                        <li><a href="#">Team</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                    <div className="h-action">
                        <a href='#' className="h-btn">log in</a>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Header;