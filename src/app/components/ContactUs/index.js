'use client'
import { useState } from "react";
import { contactUsSubmission } from "@/app/api/contact-us";
import { toastSuccess, toastError } from "@/utils/functions";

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
        
        const { name, value, type, checked } = e.target;  // use name instead of full_name

        if (type === 'checkbox') {
            setFormData((prevData) => ({
                ...prevData,
                response_request: checked
                    ? [...prevData.response_request, name]   // Use name for checkbox
                    : prevData.response_request.filter(method => method !== name),
            }));
        } else {
            setFormData((prevData) => ({
                ...prevData,
                [name]: value,   // Update form field based on name
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setloading(true)

        // Check if at least one response method is selected
        if (formData.response_request.length === 0) {
            setloading(false)
            setError('Please select at least one response method.');
            return;
        } else {
            setError(''); // Clear error if validation passes
        }

        try {
            const response = await contactUsSubmission(formData);
            if (response.message) {
                setloading(false)
                toastSuccess('Contact has been sent!')
            }
            // Optionally reset the form or show a success message
            setFormData({
                full_name: '',
                subject: '',
                email: '',
                phone_number: '',
                message: '',
                response_request: [],
            });
        } catch (error) {
            setloading(false)
            setError(error.error);
            toastError('Submission failed please try again!');
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit}>
            <div className="row">
                <div className="col-lg-6 col-12">
                    <div className="form-group">
                        <label>Full Name<span>*</span></label>
                        <input name="full_name" type="text" value={formData.full_name} onChange={handleChange} required />
                    </div>
                </div>
                <div className="col-lg-6 col-12">
                    <div className="form-group">
                        <label>Subject<span>*</span></label>
                        <input name="subject" type="text" value={formData.subject} onChange={handleChange} required />
                    </div>
                </div>
                <div className="col-lg-6 col-12">
                    <div className="form-group">
                        <label>Email<span>*</span></label>
                        <input name="email" type="email" value={formData.email} onChange={handleChange} required />
                    </div>
                </div>
                <div className="col-lg-6 col-12">
                    <div className="form-group">
                        <label>Phone Number<span>*</span></label>
                        <input name="phone_number" type="text" value={formData.phone_number} onChange={handleChange} required />
                    </div>
                </div>
                <div className="col-12">
                    <div className="form-group message">
                        <label>Description<span>*</span></label>
                        <textarea name="message" value={formData.message} onChange={handleChange} required></textarea>
                    </div>
                </div>
                <div className="col-12">
                    <label>How would you like us to respond to your request? <span>*</span></label>
                    <div className="form-group requestFields">
                        <input
                            name="Call"
                            type="checkbox"
                            checked={formData.response_request.includes("Call")}  // Bind checked state to form data
                            onChange={handleChange}
                        />
                        <label>Call</label>

                        <input
                            name="email"
                            type="checkbox"
                            checked={formData.response_request.includes("email")}  // Bind checked state to form data
                            onChange={handleChange}
                        />
                        <label>E-mail</label>

                        <input
                            name="whatsapp"
                            type="checkbox"
                            checked={formData.response_request.includes("whatsapp")}  // Bind checked state to form data
                            onChange={handleChange}
                        />
                        <label>Whatsapp</label>
                    </div>
                    {error && <div className="error-message">{error}</div>}
                </div>
                <div className="col-12">
                    <div className="form-group button">
                        <button type="submit" className="btn contactUsBtn" disabled={loading}>
                            {loading ? 'SUBMITTING...' : 'SUBMIT'}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}

export default ContactUsForm;
