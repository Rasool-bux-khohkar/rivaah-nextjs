

function InstructionBanner() {
    return (
        <section className="shop-services section home">
            <div className="container">
                <div className="row">
                    <div className="col-lg-3 col-md-6 col-12">
                        <div className="single-service">
                            {/* <i className="ti-rocket"></i> */}
                            <i className="fa fa-truck"></i>
                            <h4>Fast Delivery</h4>
                            <p>With in 3 working days</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-12">
                        <div className="single-service">
                            <i className="ti-reload"></i>
                            <h4>Free Return</h4>
                            <p>Within 30 days returns</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-12">
                        <div className="single-service">
                            <i className="ti-lock"></i>
                            <h4>Cash on Delivery</h4>
                            <p>COD All Over Pakistan</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-12">
                        <div className="single-service">
                            <i className="ti-tag"></i>
                            <h4>Best Peice</h4>
                            <p>Guaranteed price</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default InstructionBanner;