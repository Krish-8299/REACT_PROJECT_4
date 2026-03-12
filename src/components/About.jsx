const About = () => {
    return (
        <section className="about">
            <div className="container">
                <div className="row align-items-center gy-4 px-sm-0 px-3">
                    <div className="col-lg-6">
                        <div>
                            <img src="/images/photo.jpg" className="img-fluid" alt="" />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="px-xl-5 px-lg-4 px-0">
                            <div className="heading">
                                <h3 className="mb-3">About Us</h3>
                                <p className="mb-4">
                                    “Programs must be written for people to read, and only incidentally for machines to execute.”
— Abelson and Sussman
                                </p>
                                <div>
                                    <a href="#" className="read-btn d-inline-block">Read More <i className="ri-arrow-right-line ms-1" /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About