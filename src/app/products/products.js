'use client'
import BannerWithText from "../components/banner/banner-with-text";
import InstructionBanner from "../components/instruction_banner";
import NewsLetter from "../components/newsletter";
import CardView from "../components/product-section/card-view";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { fetchProductsByCategory, setCurrentPage, setPerPage, setProducts, setSortBy } from "@/redux/slice/productSlice";
import { useSearchParams } from 'next/navigation';
import Loader from "../components/Loader";

function Products() {
    const searchParams = useSearchParams();

    const category = searchParams.get('category');
    const dispatch = useDispatch();

    const [prodts, setProducts] = useState([]);
    const [search, setSearch] = useState('');

    const totalPages = useSelector((state) => state.products.last_page);
    const perPage = useSelector((state) => state.products.per_page);
    const currentPage = useSelector((state) => state.products.current_page);
    const { productsByCategory, products, sortBy, loading, postLoading, total, last_page, per_page, current_page, error } = useSelector(state => state.products)

    const [filterBy, setFilteredProducts] = useState(products);

    useEffect(() => {
        if (category) {
            getProducts();
        }
    }, [category, dispatch]);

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
            dispatch(fetchProductsByCategory({ category, page: current_page + 1, perPage: perPage, sortBy })) // Use current sort order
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

    const getProducts = (params = {}) => {
        setProducts([]);
        const currentSortBy = params.sortBy || sortBy;

        dispatch(fetchProductsByCategory({ category, page: 1, perPage: perPage, sortBy: currentSortBy, search: search, ...params }))
            .unwrap()
            .then((results) => {
                const newProducts = results.data.data;
                setProducts(newProducts);
            })
            .catch((error) => {
                console.log('Failed to Get Products:', error);
                setProducts([]);
            });

    }

    return (
        <>
            <BannerWithText />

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
                                    // <p>Loading...</p>
                                    <Loader />
                                ) : error ? (
                                    <div className="col-12 text-center my-5">
                                        <h3>Oops! Something went wrong.</h3>
                                        <p className="text-muted">{error}</p>
                                        <button className="btn btn-primary mt-3" onClick={() => getProducts()}>Try Again</button>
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
                                                {/* Showing {(current_page - 1) * perPage + 1} to {Math.min(current_page * perPage, total)} of {total} items */}
                                                {/*     Showing {(current_page - 1) * perPage + 1} of {total} items */}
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

                                {/* <div className="col-12 d-flex justify-content-center mt-3">
                                    <p>Showing 24 to 127 items</p>
                                </div>
                                <div className="col-12 d-flex justify-content-center mt-3">
                                    <div className="button">
                                        <Link href="#" className="btn button-view-all">LOAD MORE</Link>
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Instruction banner */}
            <InstructionBanner />
            {/* Newsletter */}
            {/* <NewsLetter /> */}
        </>
    );
}

export default Products;