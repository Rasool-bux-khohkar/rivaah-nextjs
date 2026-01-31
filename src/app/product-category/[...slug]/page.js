'use client'
import BannerWithText from "../../components/banner/banner-with-text";
import InstructionBanner from "../../components/instruction_banner";
import NewsLetter from "../../components/newsletter";
import CardView from "../../components/product-section/card-view";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { subCategoryProducts, fetchProducts, setCurrentPage, setPerPage, setProducts, setSortBy } from "@/redux/slice/productSlice";

import Loader from "../../components/Loader";
import { useRouter } from "next/navigation";
import styles from './style.module.css';

// export async function generateMetadata({ params, searchParams }, parent) {
//     // read route params
//     const { slug } = params;
//     const product = await fetch(`https://riwaastore.com/products/${slug[0]}`).then((res) => res.json())

//     // const previousImages = (await parent).openGraph?.images || []

//     return {
//         title: product.title,
//         // openGraph: {
//         //     images: ['/some-specific-page-image.jpg', ...previousImages],
//         // },
//     }
// }


function ProductsCategory({ params }) {

    const dispatch = useDispatch();
    const { slug } = params;
    const [categoryProducts, setCategoryProducts] = useState([]);

    const [prodts, setProducts] = useState([]);
    const [search, setSearch] = useState('');

    const totalPages = useSelector((state) => state.products.last_page);
    const perPage = useSelector((state) => state.products.per_page);
    const currentPage = useSelector((state) => state.products.current_page);
    const { products, sortBy, loading, postLoading, total, last_page, per_page, current_page, error } = useSelector(state => state.products)

    const [filterBy, setFilteredProducts] = useState(products);

    useEffect(() => {
        getProducts();
    }, []);

    const handleFilterChange = (filter) => {
        let newProducts = [...prodts];

        if (filter === "priceLowToHigh") {
            newProducts.sort((a, b) => a.price - b.price);
        } else if (filter === "priceHighToLow") {
            newProducts.sort((a, b) => b.price - a.price);
        } else if (filter === "recommended") {
            newProducts.sort((a, b) => b.view_count - a.view_count);
        }

        setFilteredProducts(filter);
        setProducts(newProducts);
    };

    const loadMore = () => {
        if (current_page < last_page) {
            dispatch(fetchProducts({ page: current_page + 1, perPage: perPage, sortBy })) // Use current sort order
                .unwrap()
                .then((results) => {
                    const newProducts = results.data.data;

                    // Filter out duplicate products by checking their IDs
                    const filteredProducts = newProducts.filter(
                        newProduct => !prodts.some(existingProduct => existingProduct.id === newProduct.id)
                    );

                    // Append new products to the existing list
                    setProducts([...prodts, ...filteredProducts]);
                })
                .catch((error) => {
                    console.error('Failed to load more products:', error);
                });
        }
    };

    const changeSortBy = (sortBy) => {
        dispatch(setSortBy(sortBy));     // Set the sortBy field
        dispatch(setCurrentPage(1));     // Reset to first page
        setProducts([]);                 // Clear the existing products

        getProducts({ sortBy: sortBy, page: 1 });
    };

    const handleRadioChange = (sortBy) => {
        changeSortBy(sortBy);
    };

    console.log('TEST TEST ====>');

    const getProducts = async () => {

        if (slug && slug.length > 0) {
            setProducts([]); // Clear current products before fetching new ones
            const productSlug = slug[0];
            const currentSortBy = sortBy;
            // dispatch(fetchProductsByCategory({ category, page: 1, perPage: perPage, sortBy: currentSortBy, search: search, ...params }))
            dispatch(subCategoryProducts({
                slug: productSlug,
                params: { page: 1, perPage: perPage, sortBy: currentSortBy, search: search, ...params }
            }))
                .unwrap()
                .then((results) => {
                    const newProducts = results.data.data;
                    setProducts(newProducts);
                })
                .catch((error) => {
                    console.log('Failed to Get Products:', error);
                    setProducts([]); // Ensure it is empty on error
                });
        }
    }

    return (
        <>
            {/* <BannerWithText id={slug} />  -- Note: BannerWithText might failed if slug is bad? Handled by component maybe. */}
            <BannerWithText id={slug} />

            <div className="breadcrumbs">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="bread-inner">
                                <ul className="bread-list">
                                    <li><Link href="/">Home<i className="ti-arrow-right"></i></Link></li>
                                    <li className="active"><Link href="products">Products</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="product-area shop-sidebar shop section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-4 col-12">
                            <div className={styles.sidebarWrapper}>
                                {/* Sort By Widget */}
                                <div className={styles.widget}>
                                    <h3 className={styles.widgetTitle}>Sort By</h3>
                                    <ul className={styles.filterList}>
                                        <li className={styles.filterItem}>
                                            <label className={styles.filterLabel} htmlFor="priceLowToHigh">
                                                <input
                                                    name="filterBy"
                                                    id="priceLowToHigh"
                                                    type="radio"
                                                    onChange={() => handleFilterChange('priceLowToHigh')}
                                                    checked={filterBy === 'priceLowToHigh'}
                                                />
                                                <span className={styles.customRadio}></span>
                                                <span className={styles.labelText}>Price: Low to High</span>
                                            </label>
                                        </li>
                                        <li className={styles.filterItem}>
                                            <label className={styles.filterLabel} htmlFor="priceHighToLow">
                                                <input
                                                    name="filterBy"
                                                    id="priceHighToLow"
                                                    type="radio"
                                                    onChange={() => handleFilterChange('priceHighToLow')}
                                                    checked={filterBy === 'priceHighToLow'}
                                                />
                                                <span className={styles.customRadio}></span>
                                                <span className={styles.labelText}>Price: High to Low</span>
                                            </label>
                                        </li>
                                        <li className={styles.filterItem}>
                                            <label className={styles.filterLabel} htmlFor="recommended">
                                                <input
                                                    name="filterBy"
                                                    id="recommended"
                                                    type="radio"
                                                    onChange={() => handleFilterChange('recommended')}
                                                    checked={filterBy === 'recommended'}
                                                />
                                                <span className={styles.customRadio}></span>
                                                <span className={styles.labelText}>Recommended</span>
                                            </label>
                                        </li>
                                    </ul>
                                </div>

                                {/* Filter By Widget */}
                                <div className={styles.widget}>
                                    <h3 className={styles.widgetTitle}>Filter By</h3>
                                    <ul className={styles.filterList}>
                                        <li className={styles.filterItem}>
                                            <label className={styles.filterLabel} htmlFor="newly">
                                                <input
                                                    name="sortBy"
                                                    id="newly"
                                                    type="radio"
                                                    value="newly"
                                                    onChange={() => handleRadioChange('newly')}
                                                    checked={sortBy === 'newly'}
                                                />
                                                <span className={styles.customRadio}></span>
                                                <span className={styles.labelText}>New Arrivals</span>
                                            </label>
                                        </li>
                                        <li className={styles.filterItem}>
                                            <label className={styles.filterLabel} htmlFor="newlyRestocked">
                                                <input
                                                    name="sortBy"
                                                    id="newlyRestocked"
                                                    type="radio"
                                                    value="newlyRestocked"
                                                    onChange={() => handleRadioChange('newlyRestocked')}
                                                    checked={sortBy === 'newlyRestocked'}
                                                />
                                                <span className={styles.customRadio}></span>
                                                <span className={styles.labelText}>Trending Products</span>
                                            </label>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-9 col-md-8 col-12">
                            <div className="row">
                                <div className="col-12">
                                    <div className="shop-top">
                                        <div className="shop-shorter">
                                            <div className="single-shorter">
                                                <label>{prodts?.length || 0} Products</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                {loading ? (
                                    <Loader />
                                ) : error ? (
                                    <div className="col-12 text-center my-5">
                                        <h3>Oops! Something went wrong.</h3>
                                        <p className="text-muted">{error}</p>
                                        <button className="btn btn-primary mt-3" onClick={getProducts}>Try Again</button>
                                    </div>
                                ) : prodts && prodts.length > 0 ? (
                                    <>
                                        {prodts.map((product, index) => (
                                            <div className="col-lg-4 col-md-6 col-12" key={index}>
                                                {product && <CardView product={product} />}
                                            </div>
                                        ))}
                                        <div className="col-12 d-flex justify-content-center mt-3">
                                            <p>
                                                {current_page} of {last_page}
                                            </p>

                                        </div>
                                        {current_page < last_page && (
                                            <div className="col-12 d-flex justify-content-center mt-3">
                                                <button onClick={loadMore} className="btn button-view-all">LOAD MORE</button>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="col-12 text-center my-5">
                                        <h3>No Products Found</h3>
                                        <p className="text-muted">We couldn't find any products in this category.</p>
                                        <Link href="/" className="btn btn-primary mt-3">Continue Shopping</Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <InstructionBanner />
            {/* <NewsLetter /> */}
        </>
    );
}

export default ProductsCategory;