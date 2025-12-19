import dia from '../Image/diagram.png';
import arm from '../Image/robotic-arm.png';


function About(){
    return (
        <div className="spacer">
            <div className="container grid-2">
                <div className="about-img">
                    <img src={require('../Image/about_two.png')} alt=""/>
                </div>
                <div className="about-det">
                    <div className="heading">About Us</div>
                    <h3 className="title">the quickest and innovative idea with the innovative intelligence solution Type a message</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat</p>
                    <div className="grid-2 about-more">
                        <div className="flex wrap align-center">
                            <div className="about-ico">
                                <img src={dia} alt="" />
                            </div>
                            <h5 className="det-title">All Device <br/> Testing System</h5>
                        </div>
                        <div className="flex wrap align-center">
                            <div className="about-ico">
                                <img src={arm} alt="" />
                            </div>
                            <h5 className="det-title">All Device <br/> Testing System</h5>
                        </div>
                    </div>
                    <a href='#' className="btn">READ MORE</a>
                </div>
            </div>
        </div>
    )
}
export default About;