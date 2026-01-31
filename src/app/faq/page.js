import FaqQuestion from "../components/faq-question-section";

export const metadata = {
    title: 'Riwaa Store FAQs – Shopping Guide, Shipping & Returns Pakistan',
    description: 'Find quick answers about Riwaa Store shopping, payment methods, shipping, and return policy. Hassle-free shopping experience with trusted online service in Pakistan.',
}

function Faq() {

    const faqs = [
        {
            question: "What products does Riwaa Store offer?",
            answer:(
                <> 
                    Riwaa Store offers a premium and affordable range of <b>branded watches, leather wallets, and stylish sunglasses</b> for men and women. All products are carefully selected for quality and style.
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
                    Yes, Riwaa Store guarantees <b>100% authentic and high-quality products.</b> Each item is checked before shipping to ensure you receive exactly what you ordered.
                </>
            )
        },
        {
            question: "What is your return or exchange policy?",
            answer:(
                <>
                    If your product is <b>damaged, defective, or not as described,</b> you can request an exchange or return within <b>7 days of delivery</b>. Our support team will guide you through the process.
                </>
            )
        }
    ];

    return (
        <section id="contact-us" className="contact-us section">
            <div className="container">
                <div className="contact-head">
                    <div className="row">
                        <div className="col-lg-12 col-12">
                            <div className="form-main">
                                <div className="title d-flex justify-content-center text-center">
                                    <h3 className="col-8">
                                        FREQUENTLY ASKED QUESTIONS
                                    </h3>
                                </div>
                                <div className="faqs-container">
                                    {faqs.map((faq, index) => (
                                        <FaqQuestion key={index} question={faq.question} answer={faq.answer} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Faq;