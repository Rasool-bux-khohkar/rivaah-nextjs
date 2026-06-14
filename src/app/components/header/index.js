'use client'

import Link from "next/link";
import Image from "next/image";
import logo from '../../../../public/images/logo.png';
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "@/redux/slice/authSlice";
import { useRouter } from "next/navigation";
import { removeFromCart } from "@/redux/slice/cartSlice";
import { toastError } from "@/utils/functions";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { searchProducts } from "@/redux/slice/productSlice";
import styles from './style.module.css';
import { fetchCategories } from "@/redux/slice/CategoriesSlice";

function Header() {

    const router = useRouter();
    const dispatch = useDispatch();
    const MySwal = withReactContent(Swal);

    const [searchOpen, setSearchOpen] = useState(false);
    const [userName, setUserName] = useState();
    const authUser = useSelector((state) => state.auth.user);
    const cartItems = useSelector(state => state.cart.items);
    const wishlistItems = useSelector(state => state.wishlist.items);

    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const categories = useSelector((state) => state.categories.categories);
    const [menuOpen, setMenuOpen] = useState(false);
    const [expandedCategory, setExpandedCategory] = useState(null); // New state for accordion

    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setIsSticky(scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const name = authUser?.first_name + ' ' + authUser?.last_name;
        setUserName(name);
    }, [authUser])

    const closeSearch = () => {
        setSearchOpen(false);
        setSearchTerm('');
        setSearchResults([]);
    };

    const toggleSearch = () => {
        if (searchOpen) {
            closeSearch();
        } else {
            setSearchOpen(true);
        }
    };

    const toggleCategory = (id) => {
        if (expandedCategory === id) {
            setExpandedCategory(null);
        } else {
            setExpandedCategory(id);
        }
    };

    const handleLogout = () => {
        dispatch(logout())
            .unwrap()
            .then(() => router.push('/login'))
            .catch((error) => console.log('logout Failed:', error));
    }

    const handleRemoveFromCart = (id) => {
        dispatch(removeFromCart(id));
    };

    const confirmDeletion = (id, name) => {
        Swal.fire({
            title: `Remove "${name}"?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: 'Yes',
            cancelButtonText: 'No',
        }).then((result) => {
            if (result.isConfirmed) {
                handleRemoveFromCart(id);
                MySwal.fire({
                    title: "Removed",
                    text: `${name} has been removed.`,
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            }
        });
    };

    useEffect(() => {
        if (searchTerm) {
            const debounce = setTimeout(() => {
                handleSearch(searchTerm);
            }, 500);
            return () => clearTimeout(debounce);
        } else {
            setSearchResults([]);
        }
    }, [searchTerm]);

    const handleSearch = async (query) => {
        if (query) {
            setIsSearching(true);
            dispatch(searchProducts(query))
                .unwrap()
                .then((result) => {
                    setSearchResults(result.data);
                    setIsSearching(false)
                })
                .catch((error) => console.log('Fail to search:', error));
        } else {
            setSearchResults([]);
        }
    };

    const handleSearchClick = () => {
        closeSearch();
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            toastError('Your cart is empty!');
            return;
        } else {
            router.push('/checkout');
        }
    };

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    return (
        <header className={`${styles.headerContainer} ${isSticky ? 'sticky-header' : ''}`}>

            {/* Top Bar */}
            <div className={styles.topBar}>
                <div className="container d-flex justify-content-center align-items-center">
                    <i className="ti-truck" style={{ marginRight: '10px', fontSize: '16px' }}></i>
                    <p className="m-0">COMPLIMENTARY SHIPPING ON ALL ORDERS IN PAKISTAN</p>
                </div>
            </div>

            <div className="container">
                <div className={styles.mainHeader}>

                    {/* Mobile Menu Toggle (Left on Mobile) */}
                    <div className="d-lg-none">
                        <button className={styles.mobileMenuToggle} onClick={() => setMenuOpen(!menuOpen)}>
                            <i className="fa fa-bars"></i>
                        </button>
                    </div>

                    {/* Logo (Left on Desktop, Center on Mobile essentially via flex spacing) */}
                    <div className={styles.logoArea}>
                        <Link href="/">
                            <Image src={logo} alt="Rivaah" width={140} height={50} style={{ objectFit: 'contain' }} />
                        </Link>
                    </div>

                    {/* Navigation Menu (Center - Desktop Only) */}
                    <div className={styles.navArea}>
                        <ul className={styles.desktopNav}>
                            {/* <li><Link href="/" className={styles.navLink}>Home</Link></li> */}
                            {categories?.slice(0, 5).map((cat) => (
                                <li key={cat.id} className={styles.navItem}>
                                    <Link href={`/product-category/${cat.slug}`} className={styles.navLink}>
                                        {cat.name}
                                        {cat.sub_categories?.length > 0 && <i className="fa fa-angle-down" style={{ marginLeft: '5px', fontSize: '12px' }}></i>}
                                    </Link>
                                    {/* Dropdown Menu */}
                                    {cat.sub_categories?.length > 0 && (
                                        <ul className={styles.dropdown}>
                                            {cat.sub_categories.map((sub) => (
                                                <li key={sub.id}>
                                                    <Link href={`/product-category/${sub.slug}`} className={styles.dropdownLink}>
                                                        {sub.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                            <li><Link href="/contact-us" className={styles.navLink}>Contact</Link></li>
                            <li><Link href="/blogs" className={styles.navLink}>Blogs</Link></li>
                        </ul>
                    </div>

                    {/* Right Icons */}
                    <div className={styles.iconArea}>
                        <button className={`btn-reset ${styles.iconLink}`} onClick={toggleSearch} style={{ background: 'none', border: 'none' }}>
                            <i className="ti-search"></i>
                        </button>

                        {/* {authUser ? (
                            <Link href="#" onClick={() => handleLogout()} className={styles.iconLink} title={`Logout (${userName})`}>
                                <i className="ti-unlock"></i>
                            </Link>
                        ) : (
                            <Link href="/login" className={styles.iconLink}>
                                <i className="ti-user"></i>
                            </Link>
                        )} */}

                        <div className="position-relative">
                            <Link href="/wishlist" className={styles.iconLink}>
                                <i className="ti-heart"></i>
                                {wishlistItems.length > 0 && <span className={styles.cartCount} style={{ backgroundColor: '#D4AF37' }}>{wishlistItems.length}</span>}
                            </Link>
                        </div>

                        <div className="position-relative">
                            <Link href="/cart" className={styles.iconLink}>
                                <i className="ti-bag"></i>
                                {cartItems.length > 0 && <span className={styles.cartCount}>{cartItems.length}</span>}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>


            {/* Mobile Menu Sidebar */}
            {menuOpen && (
                <>
                    <div className={styles.mobileMenuOverlay} onClick={() => setMenuOpen(false)}></div>
                    <div className={`${styles.mobileMenuSidebar} ${menuOpen ? styles.open : ''}`}>
                        <div className={styles.mobileMenuHeader}>
                            <h4 className={styles.mobileMenuTitle}>Menu</h4>
                            <button className={styles.mobileCloseBtn} onClick={() => setMenuOpen(false)}>
                                <i className="ti-close"></i>
                            </button>
                        </div>
                        <ul className={styles.mobileNavList}>
                            <li className={styles.mobileNavItem}>
                                <Link href="/" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>
                                    Home
                                </Link>
                            </li>
                            {categories?.map((cat) => (
                                <li key={cat.id} className={styles.mobileNavItem}>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <Link href={`/product-category/${cat.slug}`} className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>
                                            {cat.name}
                                        </Link>
                                        {cat.sub_categories?.length > 0 && (
                                            <button
                                                className={`${styles.subMenuToggle} ${expandedCategory === cat.id ? styles.active : ''}`}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    toggleCategory(cat.id);
                                                }}
                                            >
                                                <i className="fa fa-angle-down"></i>
                                            </button>
                                        )}
                                    </div>

                                    {cat.sub_categories?.length > 0 && (
                                        <div className={`${styles.mobileSubMenu} ${expandedCategory === cat.id ? styles.expanded : ''}`}>
                                            {cat.sub_categories.map(sub => (
                                                <Link
                                                    key={sub.id}
                                                    href={`/product-category/${sub.slug}`}
                                                    className={styles.mobileSubLink}
                                                    onClick={() => setMenuOpen(false)}
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </li>
                            ))}
                            <li className={styles.mobileNavItem}>
                                <Link href="/wishlist" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>
                                    Wishlist ({wishlistItems.length})
                                </Link>
                            </li>
                            <li className={styles.mobileNavItem}>
                                <Link href="/contact-us" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>
                                    Contact Us
                                </Link>
                            </li>
                            <li className={styles.mobileNavItem}>
                                <Link href="/blogs" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>
                                    Blogs
                                </Link>
                            </li>
                        </ul>
                    </div>
                </>
            )}

            {/* Search Overlay */}
            {searchOpen && (
                <div className={styles.searchBarOverlay}>
                    <div className={styles.searchContainer}>
                        <button className={styles.closeSearchBtn} onClick={closeSearch}>
                            <i className="ti-close"></i>
                        </button>
                        <input
                            type="text"
                            className={styles.searchInput}
                            placeholder="Type to search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            autoFocus
                        />
                        {searchResults.length > 0 && (
                            <ul className={styles.searchResults}>
                                {searchResults.map(product => (
                                    <li key={product.id} className={styles.searchItem}>
                                        <Link href={`/products/${product.slug}`} className={styles.searchLink} onClick={handleSearchClick}>
                                            <div className={styles.searchImageWrapper}>
                                                <Image
                                                    src={product.main_image ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/products/${product.main_image}` : "/images/placeholder.jpg"}
                                                    alt={product.name}
                                                    fill
                                                    style={{ objectFit: 'cover' }}
                                                />
                                            </div>
                                            <div className={styles.searchInfo}>
                                                <span className={styles.searchName}>{product.name}</span>
                                                <span className={styles.searchPrice}>PKR {product.price}</span>
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;