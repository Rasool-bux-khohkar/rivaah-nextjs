'use client'
import { useState } from "react";

function FaqQuestion({ question, answer }) {

    const [isActive, setIsActive] = useState(false);

    // Limit the preview text to a certain number of characters
    const previewText = answer.length > 100 ? answer.substring(0, 100) + "..." : answer;

    const faqClick = () => {
        setIsActive(!isActive);
    };

    return (
        <div className={`faq ${isActive ? 'active' : ''}`} onClick={faqClick}>
            <div className="faq-title">
                <h5>{question}</h5>
                <p className="shortFaqDescription">
                {isActive ? answer : previewText}
                </p>
            </div>
            {isActive && (
                // <p className="faq-text">
                //     {answer}
                // </p>
                typeof answer === "string" ? <p className="faq-text">{answer}</p> : <p className="faq-text">{answer}</p>
            )}
            <button className="faq-toggle">
                <i className={`fa ${isActive ? 'fa-times' : 'fa-chevron-right rotate-down'}`} aria-hidden="true"></i>
            </button>
        </div>
    );
}

export default FaqQuestion;