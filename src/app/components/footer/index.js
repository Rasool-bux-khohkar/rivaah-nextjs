import Link from "next/link";
import Image from "next/image";
import whatsappIcon from '../../../../public/images/social.png'
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
import styles from './style.module.css';

function Footer() {
    return (
        <footer className={styles.footerArea}>
            <div className={`container ${styles.footerTop}`}>
                <div className="row justify-content-center">

                    {/* Floating Whatsapp - Kept as is but styled */}
                    <a className={styles.whatsappFloat} target="_blank" href="https://api.whatsapp.com/send?phone=923192074685">
                        <Image
                            src={whatsappIcon}
                            alt="Riwaastore Whatsapp"
                            width={50}
                            height={50}
                        />
                    </a>

                    <div className="col-lg-4 col-md-6 col-12">
                        <div className={styles.column}>
                            <h4 className={styles.heading}>Customer Care</h4>
                            <ul className={styles.linkList}>
                                <li><Link href="/contact-us" className={styles.footerLink}>Contact Us</Link></li>
                                <li><Link href="/faq" className={styles.footerLink}>FAQ</Link></li>
                                <li><Link href="/track-order" className={styles.footerLink}>Track Your Order</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="col-lg-4 col-md-6 col-12">
                        <div className={styles.column}>
                            <h4 className={styles.heading}>Legal Area</h4>
                            <ul className={styles.linkList}>
                                <li><Link href="/refund-policy" className={styles.footerLink}>Return & Refund Policy</Link></li>
                                <li><Link href="/privacy-policy" className={styles.footerLink}>Privacy Policy</Link></li>
                                <li><Link href="/terms" className={styles.footerLink}>Terms of Service</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="col-lg-4 col-md-6 col-12">
                        <div className={styles.column}>
                            <h4 className={styles.heading}>Follow Us</h4>
                            <ul className={styles.socialList}>
                                <li>
                                    <Link href="https://www.facebook.com/share/16k8bpEaNM/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                        <FaFacebookF className={styles.socialIcon} />
                                    </Link>
                                </li>
                                <li>
                                    <Link href="https://www.tiktok.com/@riwaastore" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                                        <SiTiktok className={styles.socialIcon} />
                                    </Link>
                                </li>
                                <li>
                                    <Link href="https://www.instagram.com/riwaastore" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                        <FaInstagram className={styles.socialIcon} />
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>

            <div className={styles.copyright}>
                <div className="container">
                    <p className="m-0">
                        Copyright © {new Date().getFullYear()} <Link href="http://www.riwaastore.com" target="_blank" className={styles.copyrightLink}>Riwaastore</Link> — All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;