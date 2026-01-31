'use client'
import { useSelector, useDispatch } from "react-redux";
import BannerWithText from "../components/banner/banner-with-text";
import ContactUsForm from "../components/ContactUs";
import { fetchBanners } from "@/redux/slice/bannerSlice";
import Banners from "../components/banner/banners";
import { useEffect } from "react";

function ContactUs() {

    const dispatch = useDispatch();
    const { banners } = useSelector(state => state.banners);

    useEffect(() => {
        dispatch(fetchBanners());
    }, [dispatch]);

    const banner = banners?.filter(banner => banner.use_at === "contact-main-banner");

    return (
        <>
            <Banners banners={banner} />
            <section id="contact-us" className="contact-us section">
                <div className="container">
                    <div className="contact-head">
                        <div className="row">
                            <div className="col-lg-12 col-12">
                                <div className="form-main">
                                    <div className="title d-flex justify-content-center text-center">
                                        <p className="col-8">
                                        Have a question or need assistance? Our team at Riwaa Store is here to help you with product details, orders, or support. Simply fill out the form below and we will get back to you as soon as possible.
                                        </p>
                                    </div>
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