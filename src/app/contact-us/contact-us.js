'use client'
import { useSelector, useDispatch } from "react-redux";
import BannerWithText from "../components/banner/banner-with-text";
import ContactUsForm from "../components/ContactUs";
import { fetchBanners } from "@/redux/slice/bannerSlice";
import Banners from "../components/banner/banners";
import { useEffect } from "react";

function ContactUs() {

    const dispatch = useDispatch();
    const { banners, status: bannerStatus } = useSelector(state => state.banners);

    useEffect(() => {
        dispatch(fetchBanners());
    }, [dispatch]);

    const banner = banners?.filter(banner => banner.use_at === "contact-main-banner");
    const hasBanner = banner && banner.length > 0;

    return (
        <>
            {hasBanner && <Banners banners={banner} />}
            <section id="contact-us" className="contact-us section" style={{ background: '#fcfcfc', padding: '80px 0' }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10 col-12">
                            <div className="section-title text-center" style={{ marginBottom: '60px' }}>
                                <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>GET IN TOUCH</h2>
                                <p style={{ fontSize: '1.1rem', color: '#666', maxWidth: '700px', margin: '0 auto' }}>
                                    Have a question or need assistance? Our team at Rivaah is here to help you with product details, orders, or support.
                                </p>
                            </div>

                            <div className="row">
                                <div className="col-lg-4 col-12 mb-4">
                                    <div className="contact-info" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <div className="info-card" style={{ background: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', border: '1px solid #eee' }}>
                                            <div style={{ color: 'var(--color-primary)', fontSize: '24px', marginBottom: '15px' }}><i className="fa fa-phone"></i></div>
                                            <h4 style={{ marginBottom: '8px', fontSize: '1.1rem', fontWeight: '600' }}>Call Us</h4>
                                            <p style={{ color: '#666' }}>+92 300 1234567<br />Available 24/7</p>
                                        </div>
                                        <div className="info-card" style={{ background: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', border: '1px solid #eee' }}>
                                            <div style={{ color: 'var(--color-primary)', fontSize: '24px', marginBottom: '15px' }}><i className="fa fa-envelope"></i></div>
                                            <h4 style={{ marginBottom: '8px', fontSize: '1.1rem', fontWeight: '600' }}>Email Us</h4>
                                            <p style={{ color: '#666' }}>support@rivaah.com<br />info@rivaah.com</p>
                                        </div>
                                        <div className="info-card" style={{ background: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', border: '1px solid #eee' }}>
                                            <div style={{ color: 'var(--color-primary)', fontSize: '24px', marginBottom: '15px' }}><i className="fa fa-map-marker"></i></div>
                                            <h4 style={{ marginBottom: '8px', fontSize: '1.1rem', fontWeight: '600' }}>Our Location</h4>
                                            <p style={{ color: '#666' }}>Karachi, Pakistan<br />Online Branded Store</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-8 col-12">
                                    <ContactUsForm />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ContactUs;