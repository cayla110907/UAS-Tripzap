import React from 'react';

function MapSection() {
    return (
        <section className="py-5">
                <div className="container">
                    <h2 className="text-center mb-4">
                        Our Location
                    </h2>

                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title mb-3">
                                Las Vegas Marina
                            </h5>
                             <iframe
                            src="https://maps.google.com/maps?q=Las%20Vegas%20Marina&t=&z=13&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowfullscreen
                            title="Our Location"
                            ></iframe>
                            <hr className="my-4" />
                            
                            <h5 className="mb-3"> Send us a message</h5>
                            <form>
                            <div className="mb-3">
                                <label className="form-label">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                />

                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email address"
                                />
                            </div>


                            <div className="mb-3">
                                <label className="form-label">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    className="form-control"
                                    placeholder="Enter your phone number"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Message
                                </label>

                                <textarea   
                                    className="form-control"
                                    rows="4"
                                    placeholder="Enter your message"
                                ></textarea>
                            </div>
                            </form>

                            <button
                                type="submit"
                                className= "btn btn-primary w-100"
                                >
                                Send Message
                            </button>

                    </div>
                    </div>
                </div>
        </section>    
        )
}

export default MapSection;