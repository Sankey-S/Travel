import React from "react";

import { Link } from "react-router-dom";

function Contact() {
    return (
        <>
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>Contact</h2>
                        <ul>
                            <li>
                                <Link to="/">Home</Link>
                            </li>
                            <li>
                                <i className="bi bi-gear fs-6 pe-2"></i>
                                Contact
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <section className="contact-section py-5 my-5">
                <div className="container">
                    <div className="section-title contact-title">
                        <h2 className="fw-bold">
                            Get in Touch with our <br /> lovely Team
                        </h2>
                    </div>
                    <div className="row g-5">
                        <div className="col-lg-6 contact-info d-flex flex-column justify-content-center">
                            <div className="info-block d-flex">
                                <div className="info-icon me-3">
                                    <i className="fas fa-map-marker-alt"></i>
                                </div>
                                <div className="info-text">
                                    <h5>Office Address</h5>
                                    <p className="mb-0">
                                        Travel Agency Network 20
                                    </p>
                                    <p>Eastbourne Terrace, London W2 6LG</p>
                                </div>
                            </div>
                            <div className="info-block d-flex">
                                <div className="info-icon me-3">
                                    <i className="fas fa-phone-alt"></i>
                                </div>
                                <div className="info-text">
                                    <h5>Phone Number</h5>
                                    <p className="mb-0">(+91) 9685-137-380</p>
                                    <p>(+91) 8615-599-175</p>
                                </div>
                            </div>
                            <div className="info-block d-flex">
                                <div className="info-icon me-3">
                                    <i className="fas fa-envelope"></i>
                                </div>
                                <div className="info-text">
                                    <h5>Mail Address</h5>
                                    <p className="mb-0">sankeths78@gmail.com</p>
                                    <p>support@sankeymail.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <form className="contact-form">
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Full Name" />
                                </div>
                                <div className="mb-3">
                                    <input type="email" className="form-control" placeholder="Email Address" />
                                </div>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Phone Number" />
                                </div>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Subject" />
                                </div>
                                <div className="mb-3">
                                    <textarea className="form-control" rows="4" placeholder="Type your message...."></textarea>
                                </div>
                                <button type="submit" className="btn w-100 fw-bold">Send Message Now</button>
                            </form>
                        </div>
                        <div className="contact-icons d-flex gap-2">
                            <i className="fab fa-facebook-f"></i>
                            <i className="fab fa-instagram"></i>
                            <i className="fab fa-pinterest-p"></i>
                            <i className="fab fa-linkedin"></i>
                        </div>
                    </div>
                </div>
            </section>

            <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27825693.20294153!2d115.74571564347492!3d31.64230800612441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x34674e0fd77f192f%3A0xf54275d47c665244!2sJapan!5e0!3m2!1sen!2sin!4v1754579892738!5m2!1sen!2sin"
            width="100%"
            height="500"
            style={{border:0}}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            >
            </iframe>
        </>
    )
}

export default Contact