import { FaDatabase } from "react-icons/fa6";
import { FaCloudUploadAlt } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { FaBrain } from "react-icons/fa6";

function procsub(){
    return (
        <div className="proc-sub">
            <div className="container flex col just-center">
                <div className="grid-4">
                    <div className="proc-box">
                        <div className="proc-item">
                            <div className="proc-ico"><FaDatabase /></div>
                            <h5 className="proc-title font">Enter Your Detail</h5>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
                        </div>
                    </div>
                    <div className="proc-box">
                        <div className="proc-item">
                            <div className="proc-ico"><FaCloudUploadAlt /></div>
                            <h5 className="proc-title">Enter Your Detail</h5>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
                        </div>
                    </div>
                    <div className="proc-box">
                        <div className="proc-item">
                            <div className="proc-ico"><FaUserCircle />
                            </div>
                            <h5 className="proc-title">Enter Your Detail</h5>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
                        </div>
                    </div>
                    <div className="proc-box">
                        <div className="proc-item">
                            <div className="proc-ico"><FaBrain /></div>
                            <h5 className="proc-title">Enter Your Detail</h5>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
                        </div>
                    </div>
                </div>
                <a href="#" className="btn mx-auto">VIEW MORE</a>
            </div>
        </div>
    )
}

export default procsub;