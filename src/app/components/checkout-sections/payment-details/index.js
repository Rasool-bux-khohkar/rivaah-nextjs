'use client'
import Image from "next/image";
import Link from "next/link";
import PriceFormat from "../../price-format";
import { useSelector, useDispatch } from "react-redux";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { removeFromCart } from "@/redux/slice/cartSlice";
import styles from '../style.module.css';

function PaymentDetails({ handlePaymentChange, formData, loading }) {

    const dispatch = useDispatch();

    const cartItems = useSelector(state => state.cart.items);
    const MySwal = withReactContent(Swal);

    const handleRemoveFromCart = (id) => {
        dispatch(removeFromCart(id));
        // toastSuccess('Product was deleted.');
    };

    const confirmDeletion = (id, name) => {
        Swal.fire({
            title: `Remove ${name}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: 'Yes, remove',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#d33',
        }).then((result) => {
            if (result.isConfirmed) {
                handleRemoveFromCart(id);

                MySwal.fire(
                    {
                        title: "Removed!",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false,
                    }
                );
            }
        });
    };

    const subTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <div className="col-lg-5 col-12">
            <div className={styles.checkoutContainer}>
                <h2 className={styles.sectionTitle}>Your Order</h2>

                <div className={styles.orderCard}>
                    {cartItems.length > 0 ? (
                        cartItems.map((item) => (
                            <div className={styles.orderItem} key={item.id}>
                                <div className={styles.orderItemImage}>
                                    <div style={{ position: 'relative', width: '80px', height: '80px' }}>
                                        <Image
                                            src={item.main_image ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${item.main_image}` : 'https://via.placeholder.com/100x100'}
                                            fill
                                            style={{ objectFit: "cover" }}
                                            alt={item.name}
                                        />
                                    </div>
                                </div>
                                <div className={styles.orderItemDetails}>
                                    <p className={styles.itemName}>{item.name}</p>
                                    <div className={styles.itemMeta}>
                                        <span>Qty: {item.quantity}</span>
                                        <span className={styles.itemPrice}><PriceFormat price={item.price * item.quantity} /></span>
                                    </div>
                                </div>
                                <button type="button" className={styles.removeBtn} onClick={() => confirmDeletion(item.id, item.name)}>
                                    <i className="ti-trash"></i>
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className={styles.emptyCart}>Your cart is empty</div>
                    )}

                    {cartItems.length > 0 && (
                        <div style={{ borderTop: '2px dashed #eee', paddingTop: '15px', marginTop: '10px' }}>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal</span>
                                <strong><PriceFormat price={subTotal} /></strong>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span>Shipping</span>
                                <span style={{ color: 'green', fontWeight: '500' }}>Free Shipping</span>
                            </div>
                            <div className="d-flex justify-content-between" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                                <span>Total</span>
                                <span style={{ color: '#D4AF37' }}><PriceFormat price={subTotal} /></span>
                            </div>
                        </div>
                    )}
                </div>

                <div className={styles.paymentMethods}>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px' }}>Payment Method</h3>
                    <div className={styles.radioGroup}>
                        <input name="paymentMethod" id="cod" type="radio" value="3" checked onChange={handlePaymentChange} />
                        <label className={styles.radioLabel} htmlFor="cod">Cash On Delivery (COD)</label>
                    </div>
                </div>

                <button className={styles.submitBtn} type="submit" disabled={loading || cartItems.length === 0}>
                    {loading ? 'Processing Order...' : 'Place Order'}
                </button>
            </div>
        </div>
    );
}
export default PaymentDetails;