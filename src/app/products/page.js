import Products from "./products";
// import { useSearchParams } from 'next/navigation';

// export const metadata = {
    
//     title: 'Riwaastore | Proudcts',
//     description: 'riwaastore sell best artifical jewelry for women and men vist a riwaastore site.',
// }

export async function generateMetadata({ params, searchParams }) {
    // Extract parameters
    const { slug } = params;
    const category = searchParams?.category; // Correctly access query parameters as an object property

    // Fetch product details based on category
    // const product = await fetch(
    //     `https://riwaastore.com/products?category=${category}`
    // ).then((res) => res.json());

    return {
        title:`${category} | Riwaa Store`,
        description: 'Discover top-selling luxury and budget Branded Watches, Leather Wallets and Stylish Sunglasses in Pakistan Branded quality, unisex styles, and sale offers. Order online from Riwaa Store with fast COD delivery.',
    };
}

function ProductsPage() {
    return (
        <Products />
    );
}

export default ProductsPage;