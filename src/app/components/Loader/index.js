import Image from "next/image";
import loaderImage from '../../../../public/images/apple-touch-icon.png'

function Loader({ isSection = false }) {

    return (
        <div className={`preloader ${isSection ? 'loaderForSections' : ''}`}>
            <div className="preloader-inner">
                <div className="preloader-icon">
                    <Image
                        src={loaderImage}
                        alt="Loading..."
                        width={70}
                        height={70}
                        className="loader-img"
                        priority
                    />
                    <div className="loader-spinner"></div>
                </div>
            </div>
            <style jsx>{`
                .loader-spinner {
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid var(--color-primary, #D4AF37);
                    border-radius: 50%;
                    width: 30px;
                    height: 30px;
                    animation: spin 1s linear infinite;
                    margin: 20px auto 0;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}

export default Loader

