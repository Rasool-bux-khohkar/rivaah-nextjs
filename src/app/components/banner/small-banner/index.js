import SmallBannerDetail from './detail';
import Mens from "../../../../../public/images/mens.jpeg";
import Womens from "../../../../../public/images/womens.jpeg";
import NewArrival from "../../../../../public/images/newArrival.jpeg";
import Loader from '../../Loader';

function SmallBanner({ banners }) {
    if (!banners || banners.length === 0) return null;

    // Helper to get param
    const getParam = (useAt) => {
        if (useAt === 'home-filter-banner-one') return "watches";
        if (useAt === 'home-filter-banner-two') return "wallets";
        if (useAt === 'home-filter-banner-three') return "shades";
        return "";
    };

    return (
        <section className="small-banner section">
            <div className="container-fluid px-md-5">
                <div className="row g-4">
                    {/* Left Column - Large Banner */}
                    <div className="col-lg-6 col-12">
                        {banners[0] && (
                            <SmallBannerDetail
                                image={banners[0].banner_image}
                                route="products"
                                param={getParam(banners[0].use_at)}
                                text={banners[0].name}
                                description={banners[0].description}
                                isLarge={true}
                            />
                        )}
                    </div>

                    {/* Right Column - Two Stacked Banners */}
                    <div className="col-lg-6 col-12">
                        <div className="d-flex flex-column gap-4 h-100">
                            {banners[1] && (
                                <div className="flex-grow-1 two-stacked-banners">
                                    <SmallBannerDetail
                                        image={banners[1].banner_image}
                                        route="products"
                                        param={getParam(banners[1].use_at)}
                                        text={banners[1].name}
                                        description={banners[1].description}
                                    />
                                </div>
                            )}
                            {banners[2] && (
                                <div className="flex-grow-1">
                                    <SmallBannerDetail
                                        image={banners[2].banner_image}
                                        route="products"
                                        param={getParam(banners[2].use_at)}
                                        text={banners[2].name}
                                        description={banners[2].description}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SmallBanner;
