'use client'
import Image from "next/image";
import placeHolderImage from '../../../../../public/images/605090c59a5cd5e3152e24ff50c00c7d.jpg';
import Link from "next/link";
import { removeFromCart, incrementQuantity, decrementQuantity } from "@/redux/slice/cartSlice";
import { useDispatch } from "react-redux";
import PriceFormat from "../../price-format";
import { toastSuccess } from "@/utils/functions";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import styles from '../../../cart/style.module.css';

function MobileCart({ cartItems }) {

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
            confirmButtonText: 'Yes',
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
            <div className={`text-center py-5 ${styles.mobileOnly}`}>
                <p>Your cart is empty.</p>
            </div>
        );
    }

    return (
        <div className={styles.mobileOnly}>
            {cartItems.map((item) => (
                <div className={styles.mobileItem} key={item.id}>
                    <div className={styles.mobileImageWrapper}>
                        <Image
                            src={item.main_image ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${item.main_image}` : placeHolderImage}
                            alt={item.name}
                            fill
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                    <div className={styles.mobileContent}>
                        <h6 className={styles.mobileName}>{item.name}</h6>
                        <span className={styles.mobilePrice}><PriceFormat price={item.price * item.quantity} /></span>

                        <div className={styles.mobileActions}>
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

                            <span
                                className={styles.mobileRemove}
                                onClick={() => confirmDeletion(item.id, item.name)}
                            >
                                Remove
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default MobileCart