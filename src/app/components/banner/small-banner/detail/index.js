'use client'
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './style.module.css';

function SmallBannerDetail({ image, route, param, text, description }) {

    const router = useRouter();

    const handleNavigation = () => {
        router.push(`${route}?category=${param}`); // Concatenate route and query params
    };

    const [imgError, setImgError] = useState(false);

    return (
        <div className="col-lg-4 col-md-6 col-12 mb-4">
            <div className={styles.bannerWrapper} onClick={handleNavigation}>
                <div className={styles.imageContainer}>
                    <Image
                        className={styles.bannerImage}
                        src={!imgError && image ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/banners/${image}` : 'https://via.placeholder.com/600x370?text=Trending+Styles'}
                        alt={text || 'Banner'}
                        fill
                        style={{ objectFit: 'cover' }}
                        onError={() => setImgError(true)}
                    />
                    <div className={styles.overlay}></div>
                </div>
                <div className={styles.content}>
                    {text && <span className={styles.subtitle}>{text}</span>}
                    <h3 className={styles.title}>{description || 'New Collection'}</h3>
                    <span className={styles.shopLink}>Shop Now</span>
                </div>
            </div>
        </div>
    );
}

export default SmallBannerDetail;