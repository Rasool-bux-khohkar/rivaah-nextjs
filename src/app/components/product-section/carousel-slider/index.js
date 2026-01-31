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

function CarousalSlider({ products }) {

    const responsive = {
        superLargeDesktop: {
            // the naming can be any, depends on you.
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
            items: 1
        }
    };

    const dispatch = useDispatch();

    const handleAddToCart = (product) => {
        dispatch(addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            main_image: product.main_image,
            quantity: 1,
        }));
        toastSuccess('Product successfully add to cart.')
    };

    if (!products || products.length === 0) {
        return <p className="text-center text-muted">No products available</p>;
    }

    return (
        <>
            <Carousel
                className={Styles.react_multi_carousel_list}
                responsive={responsive}
                // infinite={true}           // Enables infinite loop
                // autoPlay={true}           // Enables auto-play
                // autoPlaySpeed={3000}      // Auto-play speed in milliseconds
                swipeable={true}          // Allows swipe to navigate
                draggable={true}
            >
                {products.map(product => {
                    const hoverImage = product.product_images?.[0]?.other_image;

                    return (
                        <div style={{ padding: '0 10px' }} key={product.id}>
                            <CardView product={product} />
                        </div>

                    );
                })}
            </Carousel >
        </>

    );
}

export default CarousalSlider;