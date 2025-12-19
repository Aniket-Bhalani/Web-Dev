function Contact() {
    return (
        <div className="bg-contact">
            <div className="spacer">
                <div className="container">
                    <div className="title white t-center">GET IN TOUCH </div>
                    <form action="post" className="con-form">
                        <div className="grid-3">
                            <div class="form-group">
                                <label>Your Name</label>
                                <input type="text" name="#" className="control" placeholder="your name"/>
                            </div>
                            <div class="form-group">
                                <label>Your Email</label>
                                <input type="email" name="#" className="control" placeholder="your email"/>
                            </div>
                            <div class="form-group">
                                <label>Your Phone</label>
                                <input type="text" name="#" className="control" placeholder="your contact"/>
                            </div>
                        </div>
                        <div class="form-group">
                            <button className="btn" type="submit" ><span className="button_title">View More</span></button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact;