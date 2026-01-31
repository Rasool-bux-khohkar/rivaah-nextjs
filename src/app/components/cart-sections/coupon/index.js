
import styles from '../../../cart/style.module.css';

function Coupon() {
    return (
        <div className="col-lg-7 col-12 mb-4">
            <div className={styles.couponSection}>
                <h5 className={styles.couponTitle}>Have a Coupon?</h5>
                <form action="#" target="_blank">
                    <div className={styles.couponInputGroup}>
                        <input name="Coupon" placeholder="Enter Coupon Code" className={styles.couponInput} />
                        <button className={styles.applyBtn}>Apply</button>
                    </div>
                    <div className="form-group mt-3">
                        <label className={styles.label} style={{ fontSize: '12px', fontWeight: 'bold' }}>SPECIAL INSTRUCTIONS FOR SELLER</label>
                        <textarea className={styles.notesArea} placeholder="Write instructions here..."></textarea>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Coupon;