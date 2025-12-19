import { FaShareAlt } from "react-icons/fa";

function Team(){
    return (
        <div className="spacer">
            <div className="container">
                <div className="heading mb-3 t-center">Our Team</div>
                <div className="flex">
                    <div className="pro-box">
                        <div className="profile">
                            <div className="team-img">
                                <img src={require('../Image/1.png')} alt="" className='profile-img'/>
                            </div>
                            <div className="team-cap flex space-between">
                                <div className="team-det">
                                    <div className="team-name font">Christopher luke</div>
                                    <div className="team-post font-2">Manager</div>
                                </div>
                                <button type="btn" class="team_share">
                                    <FaShareAlt />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="pro-box">
                        <div className="profile">
                            <div className="team-img">
                                <img src={require('../Image/2.png')} alt="" className='profile-img'/>
                            </div>
                            <div className="team-cap flex space-between">
                                <div className="team-det">
                                    <div className="team-name font">Vimal Gurjar</div>
                                    <div className="team-post font-2">Manager</div>
                                </div>
                                <button type="btn" class="team_share">
                                    <FaShareAlt />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="pro-box">
                        <div className="profile">
                            <div className="team-img">
                                <img src={require('../Image/3.png')} alt="" className='profile-img'/>
                            </div>
                            <div className="team-cap flex space-between">
                                <div className="team-det">
                                    <div className="team-name font">Johnson Smith</div>
                                    <div className="team-post font-2">Manager</div>
                                </div>
                                <button type="btn" class="team_share">
                                    <FaShareAlt />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="pro-box">
                        <div className="profile">
                            <div className="team-img">
                                <img src={require('../Image/4.png')} alt="" className='profile-img'/>
                            </div>
                            <div className="team-cap flex space-between">
                                <div className="team-det">
                                    <div className="team-name font">Michail Doe</div>
                                    <div className="team-post font-2">Manager</div>
                                </div>
                                <button type="btn" class="team_share">
                                    <FaShareAlt />
                                </button>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Team;