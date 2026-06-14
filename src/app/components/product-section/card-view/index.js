'use client'
import Link from "next/link";
import Image from "next/image";
import productImage from '../../../../../public/images/5dd6308de28adaee04cf7d423f48a094.jpg';
import productHoverImage from '../../../../../public/images/605090c59a5cd5e3152e24ff50c00c7d.jpg';
import { useState } from "react";
import PriceFormat from "../../price-format";
import { addToCart } from '@/redux/slice/cartSlice';
import { addToWishlist, removeFromWishlist } from '@/redux/slice/wishlistSlice';
import { toastSuccess } from "@/utils/functions";
import { useDispatch, useSelector } from "react-redux";
import styles from './style.module.css';
import { FiEye, FiHeart, FiShoppingBag } from "react-icons/fi";

function CardView({ product }) {

    const dispatch = useDispatch();
    const wishlistItems = useSelector(state => state.wishlist.items);
    const isInWishlist = wishlistItems.some(item => item.id === product.id);

    const [hoverImage] = useState(product.product_images?.[0]?.other_image);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();

        dispatch(addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            main_image: product.main_image,
            quantity: 1,
        }));
        toastSuccess('Product successfully added to cart.')
    };

    const handleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (isInWishlist) {
            dispatch(removeFromWishlist(product.id));
            toastSuccess('Product removed from wishlist.');
        } else {
            dispatch(addToWishlist(product));
            toastSuccess('Product added to wishlist.');
        }
    };

    const [imgError, setImgError] = useState(false);
    const [hoverImgError, setHoverImgError] = useState(false);

    if (!product) {
        return <p>Loading...</p>;
    }

    const mainImageUrl = product.main_image && !imgError
        ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${product.main_image}`
        : "https://via.placeholder.com/600x800?text=No+Image";

    const hoverImageUrl = hoverImage && !hoverImgError
        ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${hoverImage}`
        : "https://via.placeholder.com/600x800?text=Product+Details";

    return (
        <div className={styles.card}>
            <Link href={`/products/${product.slug}`}>
                <div className={styles.imageWrapper}>
                    <Image
                        className={styles.defaultImg}
                        src={mainImageUrl}
                        fill
                        priority
                        alt={product.name}
                        onError={() => setImgError(true)}
                    />
                    <Image
                        className={styles.hoverImg}
                        src={hoverImageUrl}
                        fill
                        priority
                        alt={product.name}
                        onError={() => setHoverImgError(true)}
                    />
                </div>
            </Link>

            <div className={styles.actions}>
                <button className={styles.actionBtn} title="Quick View">
                    <FiEye />
                </button>
                <button
                    className={`${styles.actionBtn} ${isInWishlist ? styles.activeWishlist : ''}`}
                    title={isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                    onClick={handleWishlist}
                >
                    <FiHeart fill={isInWishlist ? "currentColor" : "none"} />
                </button>
                <button className={styles.actionBtn} title="Add to Cart" onClick={handleAddToCart}>
                    <FiShoppingBag />
                </button>
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>
                    <Link href={`/products/${product.slug}`}>{product.name}</Link>
                </h3>
                <div className={styles.priceArea}>
                    {product.old_price && parseFloat(product.old_price) > parseFloat(product.price) ? (
                        <span className={styles.oldPrice}><PriceFormat price={product.old_price} /></span>
                    ) : null}
                    <span className={styles.price}><PriceFormat price={product.price} /></span>
                </div>
            </div>
        </div>
    );
}

export default CardView;