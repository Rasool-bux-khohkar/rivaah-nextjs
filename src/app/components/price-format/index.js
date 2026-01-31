// PriceFormat.js
function PriceFormat({ price }) {
    const formattedPrice = new Intl.NumberFormat('en-PK', {
        style: 'currency',
        currency: 'PKR',
        minimumFractionDigits: 2
    }).format(price);

    return <span>{formattedPrice}</span>;
};

export default PriceFormat;
