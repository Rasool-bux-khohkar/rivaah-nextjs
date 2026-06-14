'use client'
import React from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import CardView from '../components/product-section/card-view';
import styles from './style.module.css';

const WishlistPage = () => {
    const wishlistItems = useSelector((state) => state.wishlist.items);

    return (
        <div className={styles.wishlistContainer}>
            <div className={styles.breadcrumbs}>
                <div className="container">
                    <Link href="/">Home</Link> / <span>Wishlist</span>
                </div>
            </div>

            <div className="container">
                <h1 className={styles.pageTitle}>Your Wishlist</h1>

                {wishlistItems.length > 0 ? (
                    <div className={styles.wishlistGrid}>
                        {wishlistItems.map((product) => (
                            <CardView key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className={styles.emptyWishlist}>
                        <div className="mb-4">
                            <i className="fa fa-heart-o" style={{ fontSize: '60px', color: '#ddd' }}></i>
                        </div>
                        <h2>Your wishlist is empty</h2>
                        <p>Save your favorite items here to keep track of what you love.</p>
                        <div className="button mt-3">
                            <Link href="/products" className="btn" style={{ background: '#D4AF37', border: 'none' }}>
                                Start Shopping
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishlistPage;
