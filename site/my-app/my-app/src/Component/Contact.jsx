import { FaEnvelope } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { FaMapMarkerAlt } from "react-icons/fa";



function Contact() {
    return(
        <section id="contact" className="contact">
            <div className="container">
                <div className="contact-content">
                    <div className="contact-info">
                        <h2>Get In Touch</h2>
                        <p>Ready to get started? Contact us today and let's build something amazing together.</p>
                        <div className="contact-details">
                            <div className="contact-item">
                                <FaEnvelope />
                                <span>hello@dorsin.com</span>
                            </div>
                            <div className="contact-item">
                                <FaPhone />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="contact-item">
                                <FaMapMarkerAlt />
                                <span>123 Business St, City, State 12345</span>
                            </div>
                        </div>
                    </div>
                    <form className="contact-form">
                        <div className="form-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <input type="text" placeholder="Subject" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Your Message" rows={5} required></textarea>
                        </div>
                        <button type="submit" className="btn-primary">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact