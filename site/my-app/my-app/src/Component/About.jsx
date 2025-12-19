import { FaCheck } from "react-icons/fa";

function About(){
    return(
        <section id="about" className="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text">
                        <h2>Why Choose Dorsin?</h2>
                        <p>
                            We provide cutting-edge solutions for modern app development. Our platform combines powerful features
                            with intuitive design to help you create exceptional applications.
                        </p>
                        <ul className="about-list">
                            <li>
                                <FaCheck /> Modern React-based architecture
                            </li>
                            <li>
                                <FaCheck /> Bootstrap 4.2.1 framework
                            </li>
                            <li>
                                <FaCheck /> Responsive design for all devices
                            </li>
                            <li>
                                <FaCheck /> Clean and maintainable code
                            </li>
                            <li>
                                <FaCheck /> Regular updates and improvements
                            </li>
                        </ul>
                        <a href="#" className="btn-primary">
                            Learn More
                        </a>
                    </div>
                    <div className="about-image">
                        <img src={require('../Image/bg-home.jpg')} alt="Professional Office Collaboration" className="about-img" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About