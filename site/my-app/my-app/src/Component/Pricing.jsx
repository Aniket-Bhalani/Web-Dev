import { FaCheck } from "react-icons/fa";

function Pricing(){
    return(
        <section id="pricing" className="pricing">
            <div className="container">
                <div className="section-header">
                    <h2>Choose Your Plan</h2>
                    <p>Flexible pricing options for teams of all sizes</p>
                </div>
                <div className="pricing-grid">
                    <div className="pricing-card">
                        <div className="pricing-header">
                            <h3>Starter</h3>
                            <div className="price">
                                <span className="currency">$</span>
                                <span className="amount">19</span>
                                <span className="period">/month</span>
                            </div>
                        </div>
                        <ul className="pricing-features">
                            <li>
                                <FaCheck /> Up to 5 projects
                            </li>
                            <li>
                                <FaCheck /> 10GB storage
                            </li>
                            <li>
                                <FaCheck /> Email support
                            </li>
                            <li>
                                <FaCheck /> Basic analytics
                            </li>
                        </ul>
                        <a href="#" className="btn-primary">
                            Get Started
                        </a>
                    </div>
                    <div className="pricing-card">
                        <div className="pricing-header">
                            <h3>Professional</h3>
                            <div className="price">
                                <span className="currency">$</span>
                                <span className="amount">49</span>
                                <span className="period">/month</span>
                            </div>
                        </div>
                        <ul className="pricing-features">
                            <li>
                                <FaCheck /> Unlimited projects
                            </li>
                            <li>
                                <FaCheck /> 100GB storage
                            </li>
                            <li>
                                <FaCheck /> Priority support
                            </li>
                            <li>
                                <FaCheck /> Advanced analytics
                            </li>
                            <li>
                                <FaCheck /> Custom integrations
                            </li>
                        </ul>
                        <a href="#" className="btn-primary">
                            Get Started
                        </a>
                    </div>
                    <div className="pricing-card">
                        <div className="pricing-header">
                            <h3>Enterprise</h3>
                            <div className="price">
                                <span className="currency">$</span>
                                <span className="amount">99</span>
                                <span className="period">/month</span>
                            </div>
                        </div>
                        <ul className="pricing-features">
                            <li>
                                <FaCheck /> Unlimited everything
                            </li>
                            <li>
                                <FaCheck /> 1TB storage
                            </li>
                            <li>
                                <FaCheck /> 24/7 phone support
                            </li>
                            <li>
                                <FaCheck /> Custom analytics
                            </li>
                            <li>
                                <FaCheck /> Dedicated manager
                            </li>
                        </ul>
                        <a href="#" className="btn-primary">
                            Contact Sales
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Pricing