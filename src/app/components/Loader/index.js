import Image from "next/image";
import loaderImage from '../../../../public/images/apple-touch-icon.png'

function Loader() {

    return (
        <div className="preloader loaderForSections">
            <div className="preloader-inner">
                <div className="preloader-icon">
                    {/* <span></span>
                    <span></span> */}
                    <Image
                        src={loaderImage}
                        alt="Loading..."
                        width={70}
                        height={70}
                        className="loader-img"
                        priority
                    />
                    <div className="loader"></div>
                </div>
            </div>
        </div>
    );
}

export default Loader

