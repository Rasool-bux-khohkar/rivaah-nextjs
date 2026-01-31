'use client'
import Image from "next/image";
import { useState, useEffect } from "react";

function PriceSection({priceImage}) {

    const [img, setImg] = useState(priceImage);

    useEffect(() => {
        setImg(priceImage);
    },[priceImage]);


    return (
        <div className="col-lg-3 col-md-6 col-6 shopPriceIconDiv">
            <div className="image price-image">
                <Image
                src={img}
                width={80}
                height={80}
                alt="price-image"
                />
            </div>
        </div>
    );

}

export default PriceSection;