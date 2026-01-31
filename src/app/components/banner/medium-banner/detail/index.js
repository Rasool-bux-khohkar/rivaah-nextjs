import Image from 'next/image';
import Link from 'next/link';

function MediumBannerDetail() {

    return (
        <div className="col-lg-6 col-md-6 col-12">
            <div className="single-banner">
                <Image
                    src={'https://via.placeholder.com/600x370'}
                    width={500}
                    height={500}
                    alt='Medium Banner'
                />
                    <div className="content">
                        <p>Man's Collectons</p>
                        <h3>Man's items <br/>Up to<span> 50%</span></h3>
                        <Link href="#">Shop Now</Link>
                    </div>
            </div>
        </div>
    );
}

export default MediumBannerDetail;