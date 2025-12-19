import img from '../Image/cta.png'
function Solution(){
    return(
        <div className="spacer">
            <div className="container">
                <div className="sol-box flex wrap align-center just-center">
                    <div className="sol-det">
                        <div className="heading">Solutions</div>
                        <div className="title">We Provide The Immediate Solution</div>
                        <p className='margin-y-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                        <a href="#" className='btn'>LEARN MORE</a>
                    </div>
                    <div className="sol-img">
                        <img src={img} alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Solution;