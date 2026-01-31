'use client'
import Image from "next/image";
import bannerImage from '../../../../../public/images/default_banner.webp';
import shadesBannerImage from '../../../../../public/images/shades.png';
import watchesBannerImage from '../../../../../public/images/watches.png';
import walletsBannerImage from '../../../../../public/images/wallets.png';
import { useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

function BannerWithText({ id, title: propTitle, description: propDescription, image: propImage }) {

    const { categories } = useSelector((state) => state.categories);
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get("category");

    const customCategories = {
        shades: {
            title: "Designer Shades in Pakistan – Riwaa Store",
            description: "Discover authentic branded sunglasses from Cartier, Gucci, and Maybach. Original, stylish, and premium.",
            image: shadesBannerImage,
        },
        watches: {
            title: "Luxury Watches in Pakistan – Riwaa Store",
            description: "Explore a premium collection of authentic luxury watches online in Pakistan. Timeless designs with guaranteed originality and style.",
            image: watchesBannerImage,
        },
        wallets: {
            title: "Branded Wallets in Pakistan – Riwaa Store",
            description: "Shop luxury leather wallets from top brands like Louis Vuitton and Gucci. Authentic, stylish, and durable.",
            image: walletsBannerImage,
        },
    };

    const customCategory = categoryParam && customCategories[categoryParam.toLowerCase()];

    // Find subcategory if id is provided
    let subCategory = null;
    if (id && categories && categories.length > 0) {
        const categoryWithSubCategory = categories
            .filter(category => category.sub_categories && category.sub_categories.length > 0)
            .find(category => category.sub_categories.some(sub => sub.id === parseInt(id)));

        if (categoryWithSubCategory) {
            subCategory = categoryWithSubCategory.sub_categories.find(sub => sub.id === parseInt(id));
        }
    }

    const displayTitle = propTitle || (customCategory ? customCategory.title : (subCategory ? subCategory.name : "Riwaa Store"));
    const displayDescription = propDescription || (customCategory ? customCategory.description : (subCategory ? subCategory.description : "Explore premium products at Riwaa Store."));

    let displayImage = bannerImage;
    if (propImage) {
        displayImage = propImage;
    } else if (customCategory) {
        displayImage = customCategory.image;
    } else if (subCategory && subCategory.banner) {
        displayImage = `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/sub_category/${subCategory.banner}`;
    }

    return (
        <section className="small-banner section mb-3">
            <div className="container-fluid">
                <div className="row bannerImageAndTextArea">
                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="single-banner">
                            <Image
                                src={displayImage}
                                alt={displayTitle}
                                width={600}
                                height={400}
                                style={{ objectFit: 'cover' }}
                                priority
                            />
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-12 align-content-center">
                        <div className="single-banner d-flex justify-content-center">
                            <div className="bannerContent col-lg-8 col-md-8 col-12">
                                <h3 className="fw-bold">{displayTitle}</h3>
                                <p className="bannerImageWithText mt-2">
                                    {displayDescription}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default BannerWithText;