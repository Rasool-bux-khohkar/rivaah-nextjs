'use client'
import { useState } from "react";
import styles from './style.module.css';

function FaqQuestion({ question, answer }) {
    const [isActive, setIsActive] = useState(false);

    const toggleFaq = () => {
        setIsActive(!isActive);
    };

    return (
        <div className={`${styles.faqItem} ${isActive ? styles.active : ''}`} onClick={toggleFaq}>
            <div className={styles.faqHeader}>
                <h5 className={styles.faqQuestion}>{question}</h5>
                <span className={styles.faqIcon}>
                    <i className={`fa ${isActive ? 'fa-minus' : 'fa-plus'}`} aria-hidden="true"></i>
                </span>
            </div>
            <div className={`${styles.faqContent} ${isActive ? styles.expanded : ''}`}>
                <div className={styles.faqAnswer}>
                    {answer}
                </div>
            </div>
        </div>
    );
}

export default FaqQuestion;