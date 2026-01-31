import { useState } from "react";
import Select from 'react-select';
import { State, City } from 'country-state-city';
import styles from '../style.module.css';

const customSelectStyles = {
    control: (base, state) => ({
        ...base,
        width: '100%',
        height: '48px',
        lineHeight: '48px',
        borderRadius: '4px',
        border: state.isFocused ? '1px solid #D4AF37' : '1px solid #e0e0e0',
        backgroundColor: '#fff',
        color: '#333',
        boxShadow: state.isFocused ? '0 0 0 3px rgba(212, 175, 55, 0.1)' : 'none',
        paddingLeft: '5px',
        '&:hover': {
            borderColor: '#D4AF37',
        },
    }),
    input: (base) => ({
        ...base,
        color: '#333',
        margin: 0,
        padding: 0,
    }),
    singleValue: (base) => ({
        ...base,
        color: '#333',
    }),
    placeholder: (base) => ({
        ...base,
        color: '#999',
    }),
    menu: (base) => ({
        ...base,
        zIndex: 999
    })
};


function CheckoutForm({ handleInputChange, formData, error }) {

    const [cityOptions, setCityOptions] = useState([]);

    const stateOptions = State.getStatesOfCountry('PK').map((state) => ({ value: state.isoCode, label: state.name }));

    const handleStateChange = (selectedOption) => {
        const selectedState = selectedOption.value;
        handleInputChange({ target: { name: 'state', value: selectedState } });

        const cities = City.getCitiesOfState('PK', selectedState); // 'PK' for Pakistan
        const cityOptions = cities.map(city => ({ value: city.name, label: city.name }));
        setCityOptions(cityOptions);
    };


    return (
        <div className="col-lg-7 col-12 mb-4">
            <div className={styles.checkoutContainer}>
                <h2 className={styles.sectionTitle}>Billing Details</h2>
                {/* <p className={styles.subTitle}>Please fill in your details below.</p> */}
                {error && <div className="alert alert-danger">{error}</div>}

                <div className="row">
                    <div className="col-lg-6 col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>First Name <span className={styles.required}>*</span></label>
                            <input className={styles.input} type="text" name="first_name" value={formData.first_name} onChange={handleInputChange} placeholder="Ex: Ali" required />
                        </div>
                    </div>
                    <div className="col-lg-6 col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Last Name <span className={styles.required}>*</span></label>
                            <input className={styles.input} type="text" name="last_name" value={formData.last_name} onChange={handleInputChange} placeholder="Ex: Khan" required />
                        </div>
                    </div>

                    <div className="col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Email Address <span className={styles.required}>*</span></label>
                            <input className={styles.input} type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="example@email.com" required />
                        </div>
                    </div>

                    <div className="col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Phone Number <span className={styles.required}>*</span></label>
                            <input className={styles.input} type="text" name="phone_number" value={formData.phone_number} onChange={handleInputChange} placeholder="0300-1234567" required />
                        </div>
                    </div>

                    <div className="col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Country</label>
                            <input className={styles.input} type="text" name="country" value={formData.country} readOnly style={{ backgroundColor: '#f9f9f9' }} />
                        </div>
                    </div>

                    <div className="col-lg-6 col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>State / Province <span className={styles.required}>*</span></label>
                            <Select
                                name="state"
                                options={stateOptions}
                                value={stateOptions.find(option => option.value === formData.state)}
                                onChange={handleStateChange}
                                placeholder="Select State"
                                isSearchable
                                required
                                styles={customSelectStyles}
                            />
                        </div>
                    </div>

                    <div className="col-lg-6 col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>City <span className={styles.required}>*</span></label>
                            <Select
                                name="city"
                                options={cityOptions}
                                value={cityOptions.find(option => option.value === formData.city)}
                                onChange={(selectedOption) => handleInputChange({ target: { name: 'city', value: selectedOption.value } })}
                                placeholder="Select City"
                                isSearchable
                                required
                                styles={customSelectStyles}
                            />
                        </div>
                    </div>

                    <div className="col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Address <span className={styles.required}>*</span></label>
                            <input className={styles.input} type="text" name="address_one" value={formData.address_one} onChange={handleInputChange} placeholder="Street address" required />
                        </div>
                    </div>

                    <div className="col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Apartment, suite, etc. (optional)</label>
                            <input className={styles.input} type="text" name="address_two" value={formData.address_two} onChange={handleInputChange} placeholder="" />
                        </div>
                    </div>

                    <div className="col-lg-6 col-12">
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Postal Code</label>
                            <input className={styles.input} type="text" name="postal_code" value={formData.postal_code} onChange={handleInputChange} placeholder="Zip Code" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default CheckoutForm;