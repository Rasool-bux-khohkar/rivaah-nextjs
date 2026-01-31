'use client'
import Link from "next/link";
import Image from "next/image";
import { removeFromCart, incrementQuantity, decrementQuantity } from "@/redux/slice/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import PriceFormat from "../../price-format";
import { toastSuccess } from "@/utils/functions";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import styles from '../../../cart/style.module.css';

function DesktopCart({ cartItems }) {

    const dispatch = useDispatch();
    const MySwal = withReactContent(Swal);

    const handleRemoveFromCart = (id) => {
        dispatch(removeFromCart(id));
    };

    const handleIncrementQuantity = (id) => {
        dispatch(incrementQuantity(id));
        toastSuccess('Quantity increased.');
    };

    const handleDecrementQuantity = (id) => {
        dispatch(decrementQuantity(id));
        toastSuccess('Quantity decreased.');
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
                MySwal.fire({
                    title: "Removed!",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            }
        });
    };

    if (cartItems.length === 0) {
        return (
            <div className={`text-center py-5 ${styles.desktopOnly}`}>
                <p>Your cart is currently empty.</p>
                <Link href="/" className={styles.continueBtn}>Return to Shop</Link>
            </div>
        );
    }

    return (
        <div className={styles.desktopOnly}>
            <div className={styles.tableWrapper}>
                <table className={styles.cartTable}>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th></th>
                            <th>Price</th>
                            <th className="text-center">Quantity</th>
                            <th>Total</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map((item) => (
                            <tr key={item.id}>
                                <td style={{ width: '100px' }}>
                                    <div className={styles.productImage}>
                                        <Image
                                            src={item.main_image ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${item.main_image}` : 'https://via.placeholder.com/100x100'}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                            alt={item.name}
                                        />
                                    </div>
                                </td>
                                <td>
                                    <Link href={`/products/${item.id}`} className={styles.productName}>
                                        {item.name}
                                    </Link>
                                    <p className={styles.productDesc}>{item.description}</p>
                                </td>
                                <td>
                                    <span className={styles.price}><PriceFormat price={item.price} /></span>
                                </td>
                                <td className="text-center">
                                    <div className={styles.quantityGroup}>
                                        <button
                                            type="button"
                                            className={styles.qtyBtn}
                                            onClick={() => handleDecrementQuantity(item.id)}
                                            disabled={item.quantity <= 1}
                                        >
                                            <i className="ti-minus"></i>
                                        </button>
                                        <input
                                            type="text"
                                            className={styles.qtyInput}
                                            value={item.quantity}
                                            readOnly
                                        />
                                        <button
                                            type="button"
                                            className={styles.qtyBtn}
                                            onClick={() => handleIncrementQuantity(item.id)}
                                        >
                                            <i className="ti-plus"></i>
                                        </button>
                                    </div>
                                </td>
                                <td>
                                    <span className={styles.totalPrice}>
                                        <PriceFormat price={item.price * item.quantity} />
                                    </span>
                                </td>
                                <td className="text-right">
                                    <button
                                        className={styles.removeBtn}
                                        onClick={() => confirmDeletion(item.id, item.name)}
                                        title="Remove item"
                                    >
                                        <i className="ti-close"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default DesktopCart;