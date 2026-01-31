'use client'
import Image from "next/image";
import bannerImage from '../../../../../public/images/SALE_1080x_1cdc3e00-d41a-4fee-94bf-6affae4dcd89_1200x1200.webp';
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Loader from "../../Loader";

function Banners({ banners }) {

    const [bannerDetail, setBannerDetail] = useState(banners?.[0] || null);

    useEffect(() => {
        // Update bannerDetail if banners prop changes
        if (banners?.length) {
            setBannerDetail(banners[0]);
        }
    }, [banners]);

    const [imgError, setImgError] = useState(false);

    return (
        <section className="small-banner section mb-3">
            <div className="container-fluid">
                {bannerDetail && bannerDetail.banner_image ? (
                    <div className="row bannerImageAndTextArea">
                        <div className="col-lg-6 col-md-6 col-12">
                            <div className="single-banner">
                                <Image
                                    src={!imgError ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/banners/${bannerDetail?.banner_image}` : "https://via.placeholder.com/600x400?text=Mega+Sale"}
                                    alt={bannerDetail?.name}
                                    width={500}
                                    height={400}
                                    onError={() => setImgError(true)}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-12 align-content-center">
                            <div className="single-banner d-flex justify-content-center">
                                <div className="bannerContent col-lg-8 col-md-8 col-12">
                                    <h3>{bannerDetail?.name ? bannerDetail?.name : "Category"}</h3>
                                    <p className="bannerImageWithText">
                                        {bannerDetail?.description ? bannerDetail?.description : "No Description avaible"}
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                ) : (
                    <Loader />
                )}
            </div>
        </section>
    );
}

export default Banners;