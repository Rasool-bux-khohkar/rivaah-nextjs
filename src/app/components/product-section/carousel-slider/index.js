'use client'
import React, { useState } from 'react';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Link from "next/link";
import Image from "next/image";
import CardView from "../card-view";
import productImage from '../../../../../public/images/5dd6308de28adaee04cf7d423f48a094.jpg';
import productHoverImage from '../../../../../public/images/605090c59a5cd5e3152e24ff50c00c7d.jpg';
import Styles from './style.module.css';
import PriceFormat from '../../price-format';
import { addToCart } from '@/redux/slice/cartSlice';
import { toastSuccess, toastError } from "@/utils/functions";
import { useDispatch } from "react-redux";
import Loader from '@/app/loading';

import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const CustomRightArrow = ({ onClick, ...rest }) => {
    return (
        <button
            className={Styles.customArrow + " " + Styles.rightArrow}
            onClick={() => onClick()}
        >
            <FiChevronRight />
        </button>
    );
};

const CustomLeftArrow = ({ onClick, ...rest }) => {
    return (
        <button
            className={Styles.customArrow + " " + Styles.leftArrow}
            onClick={() => onClick()}
        >
            <FiChevronLeft />
        </button>
    );
};

function CarousalSlider({ products }) {

    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 3000 },
            items: 5
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 4
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 3
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 2
        }
    };

    if (!products || products.length === 0) {
        return <p className="text-center text-muted">No products available</p>;
    }

    return (
        <div className={Styles.sliderWrapper}>
            <Carousel
                className={Styles.react_multi_carousel_list}
                responsive={responsive}
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={4000}
                swipeable={true}
                draggable={true}
                customRightArrow={<CustomRightArrow />}
                customLeftArrow={<CustomLeftArrow />}
                itemClass={Styles.carouselItem}
            >
                {products.map(product => {
                    return (
                        <div style={{ padding: '0 10px' }} key={product.id}>
                            <CardView product={product} />
                        </div>
                    );
                })}
            </Carousel >
        </div>

    );
}

export default CarousalSlider;