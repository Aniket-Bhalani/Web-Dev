function Blog(){
    return (
        <div>
            <div className="spacer">
                <div className="container">
                    <div className="heading t-center">Latest NEWS</div>
                    <div className="grid-3">
                        <div className="news-item">
                            <div className="news-img">
                                <img src={require('../Image/news 1.jpg')} alt="" />
                            </div>
                            <div className="post-caption">
                                <div className="post-date">20 Jan 2024</div>
                                <h2 className="post-title">
                                    <a href="#">Facing problem to get solution of your queries? Here is the solution</a>
                                </h2>
                            </div>
                        </div>
                        <div className="news-item">
                            <div className="news-img">
                                <img src={require('../Image/news 2.jpg')} alt="" />
                            </div>
                            <div className="post-caption">
                                <div className="post-date">20 Jan 2024</div>
                                <h2 className="post-title">
                                    <a href="#">Facing problem to get solution of your queries? Here is the solution</a>
                                </h2>
                            </div>
                        </div>
                        <div className="news-item">
                            <div className="news-img">
                                <img src={require('../Image/news 2.jpg')} alt="" />
                            </div>
                            <div className="post-caption">
                                <div className="post-date">20 Jan 2024</div>
                                <h2 className="post-title">
                                    <a href="#">Facing problem to get solution of your queries? Here is the solution</a>
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Blog;