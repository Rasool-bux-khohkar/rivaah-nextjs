import MediumBannerDetail from './detail';
import Image from 'next/image';

function MediumBanner() {

    return (
        <section className="midium-banner">
        <div className="container">
          <div className="row">

            <MediumBannerDetail />
          </div>
        </div>
      </section>
    );
}

export default MediumBanner;