import FaqQuestion from "../components/faq-question-section";

export const metadata = {
    title: 'Rivaah FAQs – Shopping Guide, Shipping & Returns Pakistan',
    description: 'Find quick answers about Rivaah shopping, payment methods, shipping, and return policy. Hassle-free shopping experience with trusted online service in Pakistan.',
}

function Faq() {

    const faqs = [
        {
            question: "What products does Rivaah offer?",
            answer: (
                <>
                    Rivaah offers a premium and affordable range of <b>branded watches, leather wallets, and stylish sunglasses</b> for men and women. All products are carefully selected for quality and style.
                </>
            )
        },
        {
            question: "Do you deliver all over Pakistan?",
            answer: (
                <>
                    Yes! We deliver to <b>all cities in Pakistan</b> including Karachi, Lahore, Islamabad, and more. Orders are shipped quickly, and delivery usually takes <b>2–5 working days.</b>
                </>
            )
        },
        {
            question: "Do you offer Cash on Delivery (COD)?",
            answer: (
                <>
                    Absolutely. We provide <b>Cash on Delivery</b> for all orders so you can shop with confidence and pay when your product arrives at your doorstep.
                </>
            )
        },
        {
            question: "Are your products original and high quality?",
            answer: (
                <>
                    Yes, Rivaah guarantees <b>100% authentic and high-quality products.</b> Each item is checked before shipping to ensure you receive exactly what you ordered.
                </>
            )
        },
        {
            question: "What is your return or exchange policy?",
            answer: (
                <>
                    If your product is <b>damaged, defective, or not as described,</b> you can request an exchange or return within <b>7 days of delivery</b>. Our support team will guide you through the process.
                </>
            )
        }
    ];

    return (
        <section className="faq-section section" style={{ background: '#fcfcfc', padding: '80px 0' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-12">
                        <div className="section-title text-center" style={{ marginBottom: '50px' }}>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>FREQUENTLY ASKED QUESTIONS</h2>
                            <p style={{ fontSize: '1.1rem', color: '#666' }}>
                                Find answers to common questions about our products, delivery, and services.
                            </p>
                        </div>
                        <div className="faqs-container">
                            {faqs.map((faq, index) => (
                                <FaqQuestion key={index} question={faq.question} answer={faq.answer} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Faq;