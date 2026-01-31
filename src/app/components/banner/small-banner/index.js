import SmallBannerDetail from './detail';
import Mens from "../../../../../public/images/mens.jpeg";
import Womens from "../../../../../public/images/womens.jpeg";
import NewArrival from "../../../../../public/images/newArrival.jpeg";
import Loader from '../../Loader';

function SmallBanner({ banners }) {

    return (
        <section className="small-banner section">
            <div className="container-fluid">
                <div className="row">
                    {banners.length > 0 ? (
                        banners.map((banner, index) => {
                            let param = ""; // Default param value

                            // Conditional logic to set param based on use_at
                            if (banner.use_at === 'home-filter-banner-one') {
                                param = "watches";
                            } else if (banner.use_at === 'home-filter-banner-two') {
                                param = "wallets";
                            } else if (banner.use_at === 'home-filter-banner-three') {
                                param = "shades";
                            }

                            return (
                                <SmallBannerDetail
                                    key={index}
                                    image={banner.banner_image}
                                    route="products"
                                    param={param}  // Pass the param here
                                    text={banner.name}
                                    description={banner.description}
                                />
                            );
                        }))
                        : null
                    }
                </div>
            </div>
        </section>
    );
}

export default SmallBanner;
