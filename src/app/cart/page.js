'use client'
import Coupon from "../components/cart-sections/coupon";
import DesktopCart from "../components/cart-sections/desktop-cart";
import MobileCart from "../components/cart-sections/mobile-cart";
import CarousalSlider from "../components/product-section/carousel-slider";
import Link from "next/link";
import { useSelector } from 'react-redux';
import PriceFormat from "../components/price-format";
import { toastError } from "@/utils/functions";
import { useRouter } from 'next/navigation';
import styles from './style.module.css';

function Cart() {

    const cartItems = useSelector(state => state.cart.items);
    const router = useRouter();

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            toastError('Product was not selected yet please select the product and place the order!');
            return;
        } else {
            router.push('/checkout');
        }
    };

    return (
        <>
            <div className={styles.cartSection}>
                <div className="container">
                    <h1 className={styles.pageTitle}>Your Cart</h1>

                    <div className={styles.cartContainer}>
                        <DesktopCart cartItems={cartItems} />
                        <MobileCart cartItems={cartItems} />
                    </div>

                    <div className="row">
                        <Coupon />

                        <div className="col-lg-5 col-12">
                            <div className={styles.totalSection}>
                                <h4 className={styles.totalTitle}>Cart Totals</h4>
                                <ul className={styles.summaryList}>
                                    <li className={styles.summaryItem}>
                                        <span>Subtotal</span>
                                        <span style={{ fontWeight: 600 }}><PriceFormat price={cartItems.reduce((total, item) => total + item.price * item.quantity, 0)} /></span>
                                    </li>
                                    <li className={styles.summaryItem}>
                                        <span>Shipping</span>
                                        <span style={{ color: 'green' }}>Free</span>
                                    </li>
                                    <li className={`${styles.summaryItem} ${styles.total}`}>
                                        <span>Total</span>
                                        <span style={{ color: '#D4AF37' }}><PriceFormat price={cartItems.reduce((total, item) => total + item.price * item.quantity, 0)} /></span>
                                    </li>
                                </ul>
                                <button className={styles.checkoutBtn} onClick={handleCheckout}>Proceed to Checkout</button>
                                <Link href="/" className={styles.continueBtn}>Continue Shopping</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="product-area most-popular section trending-section">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="section-title">
                                <h2>RECOMMANDED</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <CarousalSlider />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Cart;