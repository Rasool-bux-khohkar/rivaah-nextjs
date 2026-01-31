'use client'
import Image from "next/image";
import styles from "./page.module.css";
import Slider from "./components/slider";
import SmallBanner from "./components/banner/small-banner";
import CardView from "./components/product-section/card-view";
import PriceSection from "./components/product-section/price-section";
import CarousalSlider from "./components/product-section/carousel-slider";
import BannerWithText from "./components/banner/banner-with-text";
import InstructionBanner from "./components/instruction_banner";
import NewsLetter from "./components/newsletter";
import Link from "next/link";
import { fetchTopProducts } from "@/redux/slice/productSlice";
import { fetchBanners } from "@/redux/slice/bannerSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Loader from "./components/Loader";
import Banners from "./components/banner/banners";
import { Suspense } from "react";

export default function Home() {

  const dispatch = useDispatch();

  const {
    newlyRestoredProducts = [],
    newCollection = [],
    menCollection = [],
    womenCollection = [],
  } = useSelector(state => state.products?.topProducts || {});

  const { loading, error } = useSelector(state => state.products);
  const { banners, status: bannerStatus, error: bannerError } = useSelector(state => state.banners);

  useEffect(() => {
    dispatch(fetchTopProducts());
    dispatch(fetchBanners());
  }, [dispatch]);

  const sliderBanners = banners?.filter(banner => banner.use_at === "home-main-banner") || [];
  const smallBanners = banners?.filter(banner =>
    ["home-filter-banner-one", "home-filter-banner-two", "home-filter-banner-three"].includes(banner.use_at)
  ) || [];
  const bannerWithTextBanners = banners?.filter(banner => banner.use_at === "home-bottom-banner") || [];

  if (loading || bannerStatus === 'loading') {
    return <Loader />;
  }

  // If there's a critical error (no data at all), maybe show error, but better to show what we can
  if (error || bannerError) {
    console.error("Home page data fetch error:", error, bannerError);
    // Optional: return error UI, or just render with empty data
  }

  return (
    <>
      {/* Slider Section */}
      {/* <Suspense fallback={<Loader />}> */}
      <Slider banners={sliderBanners} />
      {/* </Suspense> */}

      {/* Small Banner Section */}
      {/* <Suspense fallback={<Loader />}> */}
      <SmallBanner banners={smallBanners} />
      {/* </Suspense> */}

      <div className="product-area most-popular section trending-section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title">
                <h2>TRENDING PRODUCTS</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <Suspense fallback={<Loader />}>
                <CarousalSlider products={newlyRestoredProducts} />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Price Area */}
      {/* <section className="shop-blog section">
        <div className="container">
          <div className="row">
            <PriceSection priceImage={'https://via.placeholder.com/75x75'} />
            <PriceSection priceImage={'https://via.placeholder.com/75x75'} />
            <PriceSection priceImage={'https://via.placeholder.com/75x75'} />
            <PriceSection priceImage={'https://via.placeholder.com/75x75'} />
            <PriceSection priceImage={'https://via.placeholder.com/75x75'} />
          </div>
        </div>
      </section> */}

      {/* Restored Today */}
      {/* <div className="product-area most-popular section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title">
                <h2>WHAT RESTORED TODAY?</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <Suspense fallback={<Loader />}>
                <CarousalSlider products={newlyRestoredProducts} />
              </Suspense>
            </div>
          </div>
        </div>
      </div> */}

      {/* Our Collections */}
      <div className="product-area most-popular section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title">
                <h2>NEW ARRIVAL</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <Suspense fallback={<Loader />}>
                <CarousalSlider products={newCollection} />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Men Atelier */}
      {/* <div className="product-area most-popular section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title">
                <h2>MENS ATELIER</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <Suspense fallback={<Loader />}>
                <CarousalSlider products={menCollection} />
                <div className="col-12 d-flex justify-content-center mt-3">
                  <div className="button">
                    <Link href="#" className="btn button-view-all">VIEW ALL</Link>
                  </div>
                </div>
              </Suspense>
            </div>
          </div>
        </div>
      </div> */}

      {/* Women Atelier */}
      {/* <div className="product-area most-popular section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title">
                <h2>WOMEN ATELIER</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <Suspense fallback={<Loader />}>
                <CarousalSlider products={womenCollection} />
                <div className="col-12 d-flex justify-content-center mt-3">
                  <div className="button">
                    <Link href="#" className="btn button-view-all">VIEW ALL</Link>
                  </div>
                </div>
              </Suspense>
            </div>
          </div>
        </div>
      </div> */}

      {/* Banner With Text */}
      <Suspense fallback={<Loader />}>
        <Banners banners={bannerWithTextBanners} />
      </Suspense>
      {/* Instruction Banner */}
      <InstructionBanner />
      {/* Newsletter */}
      {/* <NewsLetter /> */}
    </>
  );
}
