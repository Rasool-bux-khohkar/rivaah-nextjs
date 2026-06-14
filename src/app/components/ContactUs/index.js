'use client'
import { useState } from "react";
import axios from "@/lib/axios";
import { toastSuccess, toastError } from "@/utils/functions";

import styles from './style.module.css';

function ContactUsForm() {
    const [formData, setFormData] = useState({
        full_name: '',
        subject: '',
        email: '',
        phone_number: '',
        message: '',
        response_request: [],
    });
    const [error, setError] = useState('');
    const [loading, setloading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            setFormData((prevData) => ({
                ...prevData,
                response_request: checked
                    ? [...prevData.response_request, name]
                    : prevData.response_request.filter(method => method !== name),
            }));
        } else {
            setFormData((prevData) => ({
                ...prevData,
                [name]: value,
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setloading(true);

        if (formData.response_request.length === 0) {
            setloading(false);
            setError('Please select at least one response method.');
            return;
        } else {
            setError('');
        }

        try {
            const response = await axios.post('/api/contact-us/submission', formData);
            if (response.data.message) {
                setloading(false);
                toastSuccess('Your message has been sent successfully!');
                setFormData({
                    full_name: '',
                    subject: '',
                    email: '',
                    phone_number: '',
                    message: '',
                    response_request: [],
                });
            }
        } catch (error) {
            setloading(false);
            setError(error.response?.data?.error || 'Submission failed. Please try again.');
            toastError('Submission failed, please try again!');
        }
    };

    return (
        <div className={styles.formWrapper}>
            <form className={styles.contactForm} onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-lg-6 col-12">
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Full Name<span>*</span></label>
                            <input
                                className={styles.input}
                                name="full_name"
                                type="text"
                                placeholder="Your Name"
                                value={formData.full_name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="col-lg-6 col-12">
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Subject<span>*</span></label>
                            <input
                                className={styles.input}
                                name="subject"
                                type="text"
                                placeholder="Purpose of Contact"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="col-lg-6 col-12">
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Email<span>*</span></label>
                            <input
                                className={styles.input}
                                name="email"
                                type="email"
                                placeholder="Example@mail.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="col-lg-6 col-12">
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Phone Number<span>*</span></label>
                            <input
                                className={styles.input}
                                name="phone_number"
                                type="text"
                                placeholder="+92 300 1234567"
                                value={formData.phone_number}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="col-12">
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>How should we respond?<span>*</span></label>
                            <div className={styles.checkboxContainer}>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        name="Call"
                                        checked={formData.response_request.includes("Call")}
                                        onChange={handleChange}
                                    />
                                    <span className={styles.checkboxCustom}></span>
                                    Call
                                </label>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        name="email"
                                        checked={formData.response_request.includes("email")}
                                        onChange={handleChange}
                                    />
                                    <span className={styles.checkboxCustom}></span>
                                    E-mail
                                </label>
                                <label className={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        name="whatsapp"
                                        checked={formData.response_request.includes("whatsapp")}
                                        onChange={handleChange}
                                    />
                                    <span className={styles.checkboxCustom}></span>
                                    Whatsapp
                                </label>
                            </div>
                            {error && <div className={styles.errorMsg}>{error}</div>}
                        </div>
                    </div>
                    <div className="col-12">
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Description<span>*</span></label>
                            <textarea
                                className={styles.textarea}
                                name="message"
                                placeholder="How can we help you?"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                    </div>
                    <div className="col-12">
                        <div className={styles.buttonArea}>
                            <button type="submit" className={styles.submitBtn} disabled={loading}>
                                {loading ? 'SENDING...' : 'SEND MESSAGE'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default ContactUsForm;
