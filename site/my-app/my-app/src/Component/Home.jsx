function Home(){
    return(
        <section id='home' className="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>
                            Build Amazing Apps with <span className="highlight">Dorsin</span>
                        </h1>
                        <p>
                            Create stunning mobile and web applications with our powerful development platform. Fast, reliable, and
                            scalable solutions for modern businesses.
                        </p>
                        <div className="hero-buttons">
                            <a href="#" className="btn-primary large">
                                Start Free Trial
                            </a>
                            <a href="#" className="btn-secondary large">
                                <i className="fas fa-play"></i>
                                Watch Demo
                            </a>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <span className="stat-number">50K+</span>
                                <span className="stat-label">Active Users</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">99.9%</span>
                                <span className="stat-label">Uptime</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">24/7</span>
                                <span className="stat-label">Support</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img src={require('../Image/img-1.jpg')} alt="Professional Team Collaboration" className="dashboard-img" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Home