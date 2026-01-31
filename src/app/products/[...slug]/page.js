'use client'
import InstructionBanner from "../../components/instruction_banner";
import CarousalSlider from "../../components/product-section/carousel-slider";
import Link from "next/link";
import Image from "next/image";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductDetail, clearProductDetail } from "@/redux/slice/productSlice";
import PriceFormat from "@/app/components/price-format";
import { addToCart } from '@/redux/slice/cartSlice';
import { toastSuccess } from "@/utils/functions";
import { useRouter } from 'next/navigation';
import Loader from "@/app/components/Loader";
import styles from './style.module.css';

const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 1 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 1 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 1 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 }
};

function ProductDetail({ params }) {

    const dispatch = useDispatch();
    const router = useRouter();

    const { slug } = params;

    // Gallery State
    const [activeImage, setActiveImage] = useState(null);

    const [currentIndex, setCurrentIndex] = useState(0); // Legacy, maybe remove?
    const [clickedBuyNow, setClickedBuyNow] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const mainCarouselRef = useRef(null);
    const productDetail = useSelector(state => state.products.productDetail);
    const { loading, error } = useSelector(state => state.products);
    const relativeProducts = useSelector((state) => state.products.relativeProducts);

    useEffect(() => {
        if (slug && slug.length > 0) {
            const productSlug = slug[0];
            dispatch(clearProductDetail());
            dispatch(fetchProductDetail(productSlug));
        }
    }, [slug, dispatch]);

    // Set active image when details load
    useEffect(() => {
        if (productDetail?.main_image) {
            setActiveImage(productDetail.main_image);
        }
    }, [productDetail]);

    // ... (keep handleAddToCart) ...
    const handleAddToCart = () => {
        setClickedBuyNow(true)
        dispatch(addToCart({
            id: productDetail.id,
            name: productDetail.name,
            price: productDetail.price,
            main_image: productDetail.main_image,
            quantity,
        }));

        // Short delay to show feedback before navigating (optional, but requested "process")
        setTimeout(() => {
            toastSuccess('Product successfully added to cart.')
            router.push('/checkout')
        }, 500);
    };

    if (loading) {
        return <Loader />;
    }

    if (error) {
        return (
            <div className="section container text-center">
                <h2>Something went wrong</h2>
                <p>{error}</p>
                <div className="button mt-3">
                    <Link href="/products" className="btn">Browse Products</Link>
                </div>
            </div>
        );
    }

    if (!productDetail) {
        return (
            <div className="section container text-center">
                <h2>Product Not Found</h2>
                <p>We couldn't find the product you're looking for.</p>
                <div className="button mt-3">
                    <Link href="/" className="btn">Go Home</Link>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className={styles.breadcrumbs}>
                <div className="container">
                    <Link href="/">Home</Link> / <span className={styles.active}>Product Details</span>
                </div>
            </div>

            <div className={styles.container}>
                <div className="container">
                    <div className="row">
                        {/* Gallery Section */}
                        {/* Gallery Section */}
                        <div className="col-lg-6 col-md-12 mb-4">
                            <div className={styles.galleryArea}>
                                {/* Main Active Image */}
                                <div className={styles.mainImageWrapper}>
                                    <Image
                                        src={activeImage ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${activeImage}` : "/images/placeholder.jpg"}
                                        alt={productDetail.name}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        priority
                                        quality={100}
                                    />
                                </div>

                                {/* Thumbnails List */}
                                <div className={styles.thumbnailsContainer}>
                                    {/* Main Image Thumbnail */}
                                    {productDetail.main_image && (
                                        <div
                                            className={`${styles.thumbItem} ${activeImage === productDetail.main_image ? styles.active : ''}`}
                                            onClick={() => setActiveImage(productDetail.main_image)}
                                        >
                                            <Image
                                                src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${productDetail.main_image}`}
                                                alt="Main View"
                                                fill
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                    )}

                                    {/* Additional Images Thumbnails */}
                                    {productDetail.product_images?.map((image, index) => (
                                        <div
                                            className={`${styles.thumbItem} ${activeImage === image.other_image ? styles.active : ''}`}
                                            key={index}
                                            onClick={() => setActiveImage(image.other_image)}
                                        >
                                            <Image
                                                src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${image.other_image}`}
                                                alt={`View ${index + 1}`}
                                                fill
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="col-lg-6 col-md-12">
                            <div className={styles.detailsArea}>
                                <h1 className={styles.title}>{productDetail.name}</h1>

                                <div className={styles.price}>
                                    {productDetail.old_price && (
                                        <span className={styles.oldPrice}><PriceFormat price={productDetail.old_price} /></span>
                                    )}
                                    <PriceFormat price={productDetail.price} />
                                </div>

                                <div className={styles.description} dangerouslySetInnerHTML={{ __html: productDetail.description }}></div>

                                <div className={styles.actions}>
                                    <h4 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Quantity</h4>
                                    <div className={styles.quantityControl}>
                                        <button className={styles.qtyBtn} onClick={() => setQuantity(prev => Math.max(1, prev - 1))}>-</button>
                                        <input type="text" className={styles.qtyInput} value={quantity} readOnly />
                                        <button className={styles.qtyBtn} onClick={() => setQuantity(prev => prev + 1)}>+</button>
                                    </div>

                                    <button
                                        className={styles.addToCartBtn}
                                        onClick={handleAddToCart}
                                        disabled={clickedBuyNow}
                                    >
                                        {clickedBuyNow ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                Processing...
                                            </>
                                        ) : 'Buy Now'}
                                    </button>

                                    <a className={styles.whatsappBtn} target="_blank" href="https://api.whatsapp.com/send?phone=923192074685">
                                        <i className="fa fa-whatsapp"></i> Order on Whatsapp
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* You May Also Like */}
            <div className="section">
                <div className="container">
                    <div className="section-title text-center">
                        <h2>YOU MAY ALSO LIKE</h2>
                    </div>
                    <div>
                        <CarousalSlider products={relativeProducts} />
                    </div>
                </div>
            </div>

            <InstructionBanner />
        </>
    );
}

export default ProductDetail;