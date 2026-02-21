'use client'
import BannerWithText from "../components/banner/banner-with-text";
import InstructionBanner from "../components/instruction_banner";
import NewsLetter from "../components/newsletter";
import CardView from "../components/product-section/card-view";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { subCategoryProducts, fetchProducts, setCurrentPage, setPerPage, setProducts, setSortBy } from "@/redux/slice/productSlice";
import Loader from "../components/Loader";
import { useRouter } from "next/navigation";


function ProductsCategory({ params }) {

    const dispatch = useDispatch();
    const { slug } = params || {};


    const [categoryProducts, setCategoryProducts] = useState([]);

    const [prodts, setProducts] = useState([]);
    const [search, setSearch] = useState('');

    const totalPages = useSelector((state) => state.products.last_page);
    const perPage = useSelector((state) => state.products.per_page);
    const currentPage = useSelector((state) => state.products.current_page);
    const { products, sortBy, loading, postLoading, total, last_page, per_page, current_page } = useSelector(state => state.products)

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

    const getProducts = async () => {
        const productSlug = Array.isArray(slug) ? slug[0] : slug;
        if (!productSlug) return;

        dispatch(subCategoryProducts({ slug: productSlug, params: { page: 1, perPage: perPage } }))
            .unwrap()
            .then((results) => {
                const newProducts = results.data;

                setProducts(newProducts);
            })
            .catch((error) => {
                console.log('Failed to Get Products:', error);
            });

    }

    return (
        <>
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
                        <div className="col-lg-3 col-md-4 col-12 sortingFilterMainDiv">
                            <div className="shop-sidebar">
                                <div className="single-widget range">
                                    <h3 className="title">SORT BY</h3>
                                    <ul className="check-box-list">
                                        <li>
                                            <label className="checkbox-inline" htmlFor="priceLowToHigh">
                                                <input
                                                    name="filterBy"
                                                    id="priceLowToHigh"
                                                    type="radio"
                                                    onChange={() => handleFilterChange('priceLowToHigh')}
                                                    checked={filterBy === 'priceLowToHigh'}
                                                />
                                                PRICE LOW TO HIGH
                                            </label>
                                        </li>
                                        <li>
                                            <label className="checkbox-inline" htmlFor="priceHighToLow">
                                                <input
                                                    name="filterBy"
                                                    id="priceHighToLow"
                                                    type="radio"
                                                    onChange={() => handleFilterChange('priceHighToLow')}
                                                    checked={filterBy === 'priceHighToLow'}
                                                />
                                                PRICE HIGH TO LOW
                                            </label>
                                        </li>
                                        <li>
                                            <label className="checkbox-inline" htmlFor="recommended">
                                                <input
                                                    name="filterBy"
                                                    id="recommended"
                                                    type="radio"
                                                    onChange={() => handleFilterChange('recommended')}
                                                    checked={filterBy === 'recommended'}
                                                />
                                                RECOMMENDED
                                            </label>
                                        </li>
                                    </ul>
                                </div>
                                <div className="single-widget range">
                                    <h3 className="title">FILTER BY</h3>
                                    <ul className="check-box-list">
                                        <li>
                                            <label className="radio-inline" htmlFor="newly">
                                                <input
                                                    name="sortBy"
                                                    id="newly"
                                                    type="radio"
                                                    value="newly"
                                                    onChange={() => handleRadioChange('newly')}
                                                    checked={sortBy === 'newly'}
                                                />
                                                NEW ARRIVAL
                                            </label>
                                        </li>
                                        <li>
                                            <label className="radio-inline" htmlFor="newlyRestocked">
                                                <input
                                                    name="sortBy"
                                                    id="newlyRestocked"
                                                    type="radio"
                                                    value="newlyRestocked"
                                                    onChange={() => handleRadioChange('newlyRestocked')}
                                                    checked={sortBy === 'newlyRestocked'}
                                                />
                                                TRANDING PRODUCTS
                                            </label>
                                        </li>
                                    </ul>
                                </div>
                                {/* <div className="single-widget range">
                                    <h3 className="title">CATEGORY</h3>
                                    <ul className="check-box-list">
                                        <li>
                                            <label className="checkbox-inline" for="1"><input name="news" id="1" type="checkbox" />MEN</label>
                                        </li>
                                        <li>
                                            <label className="checkbox-inline" for="2"><input name="news" id="2" type="checkbox" />WOMEN</label>
                                        </li>
                                        <li>
                                            <label className="checkbox-inline" for="2"><input name="news" id="2" type="checkbox" />ACCESORIES</label>
                                        </li>
                                    </ul>
                                </div> */}
                            </div>
                        </div>
                        <div className="col-lg-9 col-md-8 col-12">
                            <div className="row">
                                <div className="col-12">
                                    <div className="shop-top">
                                        <div className="shop-shorter">
                                            <div className="single-shorter">
                                                <label>{total} Products</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                {loading ? (
                                    <Loader />
                                ) : prodts ? (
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
                                    <p>Product Not Found</p>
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