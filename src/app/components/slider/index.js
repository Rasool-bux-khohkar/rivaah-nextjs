'use client'
import Link from "next/link";
import { useEffect, useState } from "react";
import defaultBannerImage from '../../../../public/images/WhatsApp Image 2025-01-10 at 12.47.34 AM.jpeg'
import Image from "next/image";
import Loader from "../Loader";

function Slider({ banners }) {

    const [bannerDetail, setBannerDetail] = useState(banners?.[0] || null);

    useEffect(() => {
        // Update bannerDetail if banners prop changes
        if (banners?.length) {
            setBannerDetail(banners[0]);
        }
    }, [banners]);


    const [imgError, setImgError] = useState(false);

    return (
        <section className="hero-slider">
            {bannerDetail && bannerDetail.banner_image ? (
                <div className="single-slider">
                    <Image
                        src={!imgError ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/banners/${bannerDetail.banner_image}` : "https://via.placeholder.com/1920x800?text=Premium+Collection"}
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                        alt="Slider image"
                        quality={100}
                        onError={() => setImgError(true)}
                    />
                    {/* <div className="image-wrap">
                        <Image
                        src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/images/banners/${bannerDetail.banner_image}`}
                        alt="Slider image"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1200px) 100vw, 100vw"
                        priority // optional: good for LCP hero
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        />
                    </div> */}
                    <div className="container banner-text">
                        <div className="row no-gutters">
                            <div className="col-lg-9 col-12">
                                <div className="text-inner">
                                    <div className="row">
                                        <div className="col-lg-7 col-12">
                                            {/* <div className="hero-text">
                                            <h1><span>UP TO 50% OFF </span>Shirt For Man</h1>
                                            <div className="button">
                                                 <Link href="#" className="btn">Shop Now!</Link>
                                            </div>
                                        </div> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </section>
    );
}

export default Slider;