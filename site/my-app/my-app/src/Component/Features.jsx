import { FaRocket } from "react-icons/fa6";
import { FaShield } from "react-icons/fa6";
import { FaMobile } from "react-icons/fa6";
import { FaCogs } from "react-icons/fa";
import { FaChartLine } from "react-icons/fa";
import { FaHeadset } from "react-icons/fa";

function Features(){
    return(
        <section id="features" className="features">
            <div className="container">
                <div className="section-header">
                    <h2>Powerful Features</h2>
                    <p>Everything you need to build and scale your applications</p>
                </div>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FaRocket />
                        </div>
                        <h3>Fast Performance</h3>
                        <p>Lightning-fast loading times and optimized performance for the best user experience.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FaShield />
                        </div>
                        <h3>Secure & Reliable</h3>
                        <p>Enterprise-grade security with 99.9% uptime guarantee and data protection.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FaMobile />
                        </div>
                        <h3>Mobile First</h3>
                        <p>Responsive design that works perfectly on all devices and screen sizes.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FaCogs />
                        </div>
                        <h3>Easy Integration</h3>
                        <p>Simple APIs and SDKs for seamless integration with your existing systems.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FaChartLine />
                        </div>
                        <h3>Analytics</h3>
                        <p>Comprehensive analytics and reporting to track your app's performance.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <FaHeadset />
                        </div>
                        <h3>24/7 Support</h3>
                        <p>Round-the-clock customer support to help you whenever you need assistance.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Features