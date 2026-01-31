"use client"
import Image from "next/image";
import paymentImage from '../../../public/images/payment-method.png';
import InstructionBanner from "../components/instruction_banner";
import Link from "next/link";
import CheckoutForm from "../components/checkout-sections/checkout-form";
import PaymentDetails from "../components/checkout-sections/payment-details";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { checkoutSubmission } from "@/app/api/checkout";
import { toastSuccess, toastError } from "@/utils/functions";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { clearCart } from "@/redux/slice/cartSlice";
import { useRouter } from 'next/navigation';

function Checkout() {

    const dispatch = useDispatch();
    const router = useRouter();

    const MySwal = withReactContent(Swal);

    const cartItems = useSelector(state => state.cart.items);
    const [error, setError] = useState('');
    const [loading, setloading] = useState(false);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        address_one: '',
        address_two: '',
        postal_code: '',
        city: '',
        state: '',
        country: 'Pakistan',
        paymentMethod: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handlePaymentChange = (e) => {
        setFormData({
            ...formData,
            paymentMethod: e.target.value
        });
    };

    /** placed the order and submit the user input data */
    const handleSubmit = async () => {
        const checkoutData = {
            ...formData,
            cartItems
        };

        setloading(true);

        try {
            const response = await checkoutSubmission(checkoutData);
            if (response?.message) {
                setloading(false)
                orderPlacedDetails(response.data)
                toastSuccess(response?.message || "You're order has been placed!")
                dispatch(clearCart());
            }
        } catch (error) {
            setloading(false);
            toastError(error.message || 'Submission failed, please try again!');

            // // Handle validation errors
            if (error.data && error.status === 422) {
                const errorMessages = error.data.errors;
                const errorMessageArray = Object.values(errorMessages).flat();
                setError(errorMessageArray.join(', '));
            } else {
                setError(error.data.message || 'Submission failed, please try again!');
            }
        }
    };

    /**confirmation of placed the order  */
    const confirmOrderPlacement = (id, name) => {
        Swal.fire({
            title: `Are you sure you want to place the order ?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: 'Yes, place it!',
            cancelButtonText: 'No, cancel!',
        }).then((result) => {
            if (result.isConfirmed) {
                handleSubmit();
            }
        });
    };

    const onSubmit = (e) => {
        e.preventDefault(); // Prevent default form submission
        confirmOrderPlacement(); // Show confirmation dialog
    };

    // const orderPlacedDetails = (orderData) => {
    //     const { first_name, last_name, email, phone_number, address_one, address_two, city, state, postal_code, country, cartItems } = orderData;

    //     // Format the order details for the SweetAlert
    //     const itemsDetails = cartItems.map(item => `${item.name} - ${item.price}`).join('<br>');

    //     Swal.fire({
    //         title: 'Order Placed Successfully!',
    //         html: `
    //             <strong>Customer Details:</strong><br>
    //             Name: ${first_name} ${last_name}<br>
    //             Email: ${email}<br>
    //             Phone: ${phone_number}<br>
    //             <strong>Shipping Address:</strong><br>
    //             ${address_one}, ${address_two}<br>
    //             ${city}, ${state}, ${postal_code}, ${country}<br>
    //             <strong>Items Ordered:</strong><br>
    //             ${itemsDetails}
    //         `,
    //         icon: "success",
    //         confirmButtonText: 'OK',
    //     });
    // };

    /** After Order placed Details show to user, what he/she ordered */
    const orderPlacedDetails = (orderData) => {
        const {
            first_name,
            last_name,
            email,
            phone_number,
            address_one,
            address_two,
            city,
            state,
            postal_code,
            country,
            cartItems
        } = orderData;

        // Calculate total price and create table rows for items
        const itemsRows = cartItems.map(item => `
            <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">${item.name}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">Rs ${item.price}</td>
            </tr>
        `).join('');

        const totalPrice = "Rs " + cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);

        // Create HTML for customer details table
        const customerDetailsTable = `
            <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                <thead>
                    <tr>
                        <th style="border: 1px solid #ddd; padding: 8px;">Field</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">Details</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">First Name</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${first_name}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">Last Name</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${last_name}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">Email</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${email}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">Phone</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${phone_number}</td>
                    </tr>
                </tbody>
            </table>
        `;

        // Create HTML for shipping address table
        const shippingAddressTable = `
            <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                <thead>
                    <tr>
                        <th style="border: 1px solid #ddd; padding: 8px;">Field</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">Details</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">Address 1</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${address_one}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">Address 2</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${address_two}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">City</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${city}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">State</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${state}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">Postal Code</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${postal_code}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px;">Country</td>
                        <td style="border: 1px solid #ddd; padding: 8px;">${country}</td>
                    </tr>
                </tbody>
            </table>
        `;

        // Create HTML for items ordered table
        const itemsTable = `
            <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                <thead>
                    <tr>
                        <th style="border: 1px solid #ddd; padding: 8px;">Item</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">Price</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsRows}
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px; font-weight: bold;">Total</td>
                        <td style="border: 1px solid #ddd; padding: 8px; font-weight: bold;">${totalPrice}</td>
                    </tr>
                </tbody>
            </table>
        `;

        // Combine all tables into the alert
        const htmlContent = `
            <strong>Order Placed Successfully!</strong><br><br>
            <strong>Customer Details:</strong>${customerDetailsTable}<br>
            <strong>Shipping Address:</strong>${shippingAddressTable}<br>
            <strong>Items Ordered:</strong>${itemsTable}
        `;

        Swal.fire({
            title: 'Order Placed Successfully!',
            html: htmlContent,
            icon: "success",
            confirmButtonText: 'OK',
        }).then((result) => {
            if (result.isConfirmed) {
                // Redirect to the home page
                router.push('/');
            }
        });
    };


    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="bread-inner">
                                <ul className="bread-list">
                                    <li><Link href="cart">Cart<i className="ti-arrow-right"></i></Link></li>
                                    <li className="active"><Link href="#">Checkout</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="py-5" style={{ backgroundColor: '#f8f5f2' }}>
                <div className="container">
                    <div className="row">
                        <form className="d-flex flex-wrap w-100 justify-content-between" onSubmit={onSubmit}>
                            <CheckoutForm handleInputChange={handleInputChange} formData={formData} error={error} />
                            <PaymentDetails handlePaymentChange={handlePaymentChange} formData={formData} loading={loading} />
                        </form>
                    </div>
                </div>
            </section>

            <InstructionBanner />
        </>
    );
}

export default Checkout;